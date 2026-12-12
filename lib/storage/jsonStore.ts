import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Store, SettingsStore } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

async function readJson<T>(fileName: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, fileName), "utf-8");
    return JSON.parse(raw) as T;
  } catch (err: unknown) {
    // Missing/corrupt file falls back to a safe default rather than
    // crashing the whole admin or public site for one bad collection.
    if ((err as NodeJS.ErrnoException)?.code === "ENOENT") return fallback;
    console.error(`[storage] Failed to read ${fileName}, using fallback.`, err);
    return fallback;
  }
}

async function writeJson<T>(fileName: string, value: T): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(path.join(DATA_DIR, fileName), JSON.stringify(value, null, 2), "utf-8");
}

/**
 * JSON-file-backed implementation of Store<T>. Reads/writes the entire
 * collection file on every call -- simple and easy to reason about, which
 * matters more than raw throughput for a low-traffic admin tool used by a
 * handful of staff per center.
 */
export class JsonStore<T extends { id: string }> implements Store<T> {
  constructor(private fileName: string) {}

  async list(): Promise<T[]> {
    return readJson<T[]>(this.fileName, []);
  }

  async get(id: string): Promise<T | null> {
    const all = await this.list();
    return all.find((item) => item.id === id) ?? null;
  }

  async create(data: Omit<T, "id"> & { id?: string }): Promise<T> {
    const all = await this.list();
    const record = { ...data, id: data.id ?? randomUUID() } as T;
    all.push(record);
    await writeJson(this.fileName, all);
    return record;
  }

  async update(id: string, patch: Partial<T>): Promise<T | null> {
    const all = await this.list();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) return null;
    all[index] = { ...all[index], ...patch, id } as T;
    await writeJson(this.fileName, all);
    return all[index];
  }

  async remove(id: string): Promise<boolean> {
    const all = await this.list();
    const next = all.filter((item) => item.id !== id);
    if (next.length === all.length) return false;
    await writeJson(this.fileName, next);
    return true;
  }
}

/** JSON-file-backed implementation of SettingsStore<T> for single-document
 * settings like theme or donation details. */
export class JsonSettingsStore<T> implements SettingsStore<T> {
  constructor(
    private fileName: string,
    private defaultValue: T,
  ) {}

  async read(): Promise<T> {
    return readJson<T>(this.fileName, this.defaultValue);
  }

  async write(value: T): Promise<T> {
    await writeJson(this.fileName, value);
    return value;
  }
}
