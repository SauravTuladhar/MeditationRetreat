/**
 * Generic storage contract. Every content type in the CMS is read/written
 * through a Store<T> instead of touching files directly. To move a client
 * from JSON files to a real database later, write one new class that
 * implements this interface (see jsonStore.ts for the reference
 * implementation) and swap it in lib/storage/collections.ts -- nothing
 * else in the app needs to change.
 */
export interface Store<T extends { id: string }> {
  list(): Promise<T[]>;
  get(id: string): Promise<T | null>;
  create(data: Omit<T, "id"> & { id?: string }): Promise<T>;
  update(id: string, patch: Partial<T>): Promise<T | null>;
  remove(id: string): Promise<boolean>;
}

/** Non-list, single-document settings (theme, donations, locale strings). */
export interface SettingsStore<T> {
  read(): Promise<T>;
  write(value: T): Promise<T>;
}
