import { useState, type FormEvent } from "react"
import PageHeader from "@/components/common/PageHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Sample data: replace with an API call when the backend exists
const sampleCategories = [
  { id: 1, name: "Technology" },
  { id: 2, name: "Finance" },
  { id: 3, name: "Healthcare" },
]

export default function Categories() {
  const [categories, setCategories] = useState(sampleCategories)
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [confirmId, setConfirmId] = useState<number | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const newName = name.trim()

    if (!newName) return setError("Enter a category name.")
    if (categories.some((c) => c.name.toLowerCase() === newName.toLowerCase())) {
      return setError("That category already exists.")
    }

    setCategories([...categories, { id: Date.now(), name: newName }])
    setName("")
    setError("")
  }

  function remove(id: number) {
    setCategories(categories.filter((c) => c.id !== id))
    setConfirmId(null)
  }

  const sorted = [...categories].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <div className="space-y-6">
      <PageHeader title="Categories" description="Manage job categories." />

      <div className="max-w-2xl overflow-hidden rounded-xl border bg-card">
        <form onSubmit={handleSubmit} className="space-y-2 border-b p-5">
          <label htmlFor="category" className="text-sm font-medium">
            Add a category
          </label>
          <div className="flex gap-2">
            <Input
              id="category"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError("")
              }}
              placeholder="For example, Education"
              aria-invalid={!!error}
            />
            <Button type="submit">Add category</Button>
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </form>

        <p className="bg-muted/50 px-5 py-2 text-sm text-muted-foreground">
          {categories.length} {categories.length === 1 ? "category" : "categories"}
        </p>

        <ul className="divide-y">
          {categories.length === 0 && (
            <li className="p-10 text-center text-sm text-muted-foreground">
              No categories yet. Add your first one.
            </li>
          )}
          {sorted.map((c) => (
            <li key={c.id} className="flex min-h-14 items-center justify-between gap-4 px-5 py-2">
              <span className="text-sm font-medium">{c.name}</span>
              {confirmId === c.id ? (
                <span className="flex items-center gap-2">
                  <Button variant="destructive" size="sm" onClick={() => remove(c.id)}>
                    Confirm removal
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setConfirmId(null)}>
                    Keep
                  </Button>
                </span>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfirmId(c.id)}
                  aria-label={`Remove ${c.name}`}
                >
                  Remove
                </Button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}