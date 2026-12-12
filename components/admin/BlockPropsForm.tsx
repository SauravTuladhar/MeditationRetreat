"use client";

import type { FieldSpec } from "@/lib/types";
import type { Card } from "@/blocks/CardGrid/schema";
import type { Faq } from "@/blocks/FaqList/schema";
import ImageUploadField from "./ImageUploadField";
import { inputClass, labelClass, buttonSecondaryClass, buttonDangerClass } from "./formStyles";

type Values = Record<string, unknown>;

/**
 * Renders an edit form for ANY block type purely from its FieldSpec[]
 * (see blocks/<Name>/schema.ts). This is what lets the Page Builder
 * support every current and future block without a bespoke admin form
 * per block -- a new block only needs a schema + fields export to be
 * fully editable here.
 */
export default function BlockPropsForm({ fields, values, onChange }: { fields: FieldSpec[]; values: Values; onChange: (values: Values) => void }) {
  function set(name: string, value: unknown) {
    onChange({ ...values, [name]: value });
  }

  return (
    <div className="space-y-4">
      {fields.map((field) => {
        const value = values[field.name];
        switch (field.type) {
          case "text":
          case "url":
            return (
              <div key={field.name}>
                <label className={labelClass}>{field.label}</label>
                {field.helpText && <p className="text-xs text-muted">{field.helpText}</p>}
                <input className={inputClass} type="text" value={(value as string) ?? ""} onChange={(e) => set(field.name, e.target.value)} />
              </div>
            );
          case "number":
            return (
              <div key={field.name}>
                <label className={labelClass}>{field.label}</label>
                <input
                  className={inputClass}
                  type="number"
                  value={(value as number) ?? 0}
                  onChange={(e) => set(field.name, Number(e.target.value))}
                />
              </div>
            );
          case "boolean":
            return (
              <label key={field.name} className="flex items-center gap-2 text-sm text-ink">
                <input type="checkbox" checked={Boolean(value)} onChange={(e) => set(field.name, e.target.checked)} />
                {field.label}
              </label>
            );
          case "textarea":
          case "markdown":
            return (
              <div key={field.name}>
                <label className={labelClass}>{field.label}</label>
                {field.helpText && <p className="text-xs text-muted">{field.helpText}</p>}
                <textarea
                  className={inputClass}
                  rows={field.type === "markdown" ? 6 : 3}
                  value={(value as string) ?? ""}
                  onChange={(e) => set(field.name, e.target.value)}
                />
              </div>
            );
          case "image":
            return (
              <ImageUploadField
                key={field.name}
                label={field.label}
                value={(value as string) ?? ""}
                onChange={(url) => set(field.name, url)}
              />
            );
          case "select":
            return (
              <div key={field.name}>
                <label className={labelClass}>{field.label}</label>
                <select className={inputClass} value={(value as string) ?? ""} onChange={(e) => set(field.name, e.target.value)}>
                  {(field.options ?? []).map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            );
          case "cards":
            return (
              <CardsField
                key={field.name}
                label={field.label}
                cards={(value as Card[]) ?? []}
                onChange={(cards) => set(field.name, cards)}
              />
            );
          case "faqs":
            return (
              <FaqsField
                key={field.name}
                label={field.label}
                items={(value as Faq[]) ?? []}
                onChange={(items) => set(field.name, items)}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

function CardsField({ label, cards, onChange }: { label: string; cards: Card[]; onChange: (cards: Card[]) => void }) {
  function updateCard(index: number, patch: Partial<Card>) {
    onChange(cards.map((card, i) => (i === index ? { ...card, ...patch } : card)));
  }
  function removeCard(index: number) {
    onChange(cards.filter((_, i) => i !== index));
  }
  function addCard() {
    onChange([...cards, { title: "", text: "", image: "", link: "" }]);
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="mt-2 space-y-3">
        {cards.map((card, i) => (
          <div key={i} className="rounded-card border border-border p-3">
            <div className="flex justify-end">
              <button type="button" onClick={() => removeCard(i)} className={buttonDangerClass}>
                Remove
              </button>
            </div>
            <input className={inputClass} placeholder="Title" value={card.title} onChange={(e) => updateCard(i, { title: e.target.value })} />
            <textarea
              className={inputClass}
              rows={2}
              placeholder="Text"
              value={card.text}
              onChange={(e) => updateCard(i, { text: e.target.value })}
            />
            <ImageUploadField label="Image" value={card.image} onChange={(url) => updateCard(i, { image: url })} />
            <input className={inputClass} placeholder="Link (optional)" value={card.link} onChange={(e) => updateCard(i, { link: e.target.value })} />
          </div>
        ))}
      </div>
      <button type="button" onClick={addCard} className={`${buttonSecondaryClass} mt-2`}>
        Add Card
      </button>
    </div>
  );
}

function FaqsField({ label, items, onChange }: { label: string; items: Faq[]; onChange: (items: Faq[]) => void }) {
  function updateItem(index: number, patch: Partial<Faq>) {
    onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }
  function removeItem(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }
  function addItem() {
    onChange([...items, { question: "", answer: "" }]);
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="mt-2 space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-card border border-border p-3">
            <div className="flex justify-end">
              <button type="button" onClick={() => removeItem(i)} className={buttonDangerClass}>
                Remove
              </button>
            </div>
            <input
              className={inputClass}
              placeholder="Question"
              value={item.question}
              onChange={(e) => updateItem(i, { question: e.target.value })}
            />
            <textarea
              className={inputClass}
              rows={2}
              placeholder="Answer"
              value={item.answer}
              onChange={(e) => updateItem(i, { answer: e.target.value })}
            />
          </div>
        ))}
      </div>
      <button type="button" onClick={addItem} className={`${buttonSecondaryClass} mt-2`}>
        Add Question
      </button>
    </div>
  );
}
