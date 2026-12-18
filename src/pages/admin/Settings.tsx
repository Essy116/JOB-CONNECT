import { useState, type FormEvent } from "react"
import PageHeader from "@/components/common/PageHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const defaults = { siteName: "JobConnect", supportEmail: "support@example.com" }

export default function Settings() {
  const [savedValues, setSavedValues] = useState(defaults)
  const [form, setForm] = useState(defaults)
  const [saved, setSaved] = useState(false)

  const changed =
    form.siteName !== savedValues.siteName || form.supportEmail !== savedValues.supportEmail

  function update(field: keyof typeof defaults, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  // Not stored anywhere yet: send this to the API when the backend exists
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSavedValues(form)
    setSaved(true)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Platform settings." />

      <form onSubmit={handleSubmit} className="max-w-3xl overflow-hidden rounded-xl border bg-card">
        <div className="grid gap-4 border-b p-6 sm:grid-cols-[1fr_1.5fr]">
          <div>
            <Label htmlFor="siteName">Site name</Label>
            <p className="mt-1 text-sm text-muted-foreground">The name of your platform.</p>
          </div>
          <Input
            id="siteName"
            value={form.siteName}
            onChange={(e) => update("siteName", e.target.value)}
            required
          />
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-[1fr_1.5fr]">
          <div>
            <Label htmlFor="supportEmail">Support email</Label>
            <p className="mt-1 text-sm text-muted-foreground">Where users can ask for help.</p>
          </div>
          <Input
            id="supportEmail"
            type="email"
            value={form.supportEmail}
            onChange={(e) => update("supportEmail", e.target.value)}
            required
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/50 px-6 py-4">
          <p role="status" className="text-sm text-muted-foreground">
            {changed ? "You have unsaved changes." : saved ? "Saved for this visit only." : ""}
          </p>
          <div className="ml-auto flex gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={!changed}
              onClick={() => setForm(savedValues)}
            >
              Discard
            </Button>
            <Button type="submit" disabled={!changed}>
              Save changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}