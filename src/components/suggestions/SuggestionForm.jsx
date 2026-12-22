import { useState } from 'react'
import { Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import useSuggestions from '../../hooks/useSuggestions.js'
import { SUGGESTION_CATEGORIES } from '../../utils/constants.js'

const initialValues = {
  title: '',
  category: '',
  description: '',
  area: '',
  citizenName: '',
}

function validate(values) {
  const errors = {}
  const title = values.title.trim()
  const description = values.description.trim()

  if (title.length === 0) {
    errors.title = 'Enter a title for your suggestion.'
  } else if (title.length < 5) {
    errors.title = 'Use at least 5 characters for the title.'
  }

  if (!SUGGESTION_CATEGORIES.includes(values.category)) {
    errors.category = 'Choose a category.'
  }

  if (description.length === 0) {
    errors.description = 'Describe the issue or improvement you are suggesting.'
  } else if (description.length < 20) {
    errors.description = 'Use at least 20 characters so the issue is clear.'
  }

  if (values.area.trim().length === 0) {
    errors.area = 'Enter the area or ward where this issue is located.'
  }

  return errors
}

function SuggestionForm() {
  const { addSuggestion } = useSuggestions()
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    setSuccessMessage('')
    setSubmitError('')

    if (touched[name]) {
      setErrors(validate(nextValues))
    }
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors(validate(values))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validate(values)
    setTouched({
      title: true,
      category: true,
      description: true,
      area: true,
    })
    setErrors(validationErrors)
    setSuccessMessage('')
    setSubmitError('')

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    try {
      const suggestion = addSuggestion(values)
      setSuccessMessage(
        `Your suggestion “${suggestion.title}” has been submitted successfully.`,
      )
      setValues(initialValues)
      setTouched({})
      setErrors({})
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Your suggestion could not be saved. Please try again.',
      )
    }
  }

  function fieldClassName(hasError) {
    return `w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
      hasError
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
    }`
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="title"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Suggestion title <span className="text-rose-700">*</span>
          </label>
          <input
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={120}
            required
            aria-invalid={Boolean(touched.title && errors.title)}
            aria-describedby={touched.title && errors.title ? 'title-error' : undefined}
            placeholder="For example, repair the footpath near the library"
            className={fieldClassName(Boolean(touched.title && errors.title))}
          />
          {touched.title && errors.title && (
            <p id="title-error" className="mt-1.5 text-sm text-rose-700">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Category <span className="text-rose-700">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={Boolean(touched.category && errors.category)}
            aria-describedby={
              touched.category && errors.category ? 'category-error' : undefined
            }
            className={fieldClassName(Boolean(touched.category && errors.category))}
          >
            <option value="">Choose a category</option>
            {SUGGESTION_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {touched.category && errors.category && (
            <p id="category-error" className="mt-1.5 text-sm text-rose-700">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="area"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Area / ward name <span className="text-rose-700">*</span>
          </label>
          <input
            id="area"
            name="area"
            value={values.area}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={100}
            required
            aria-invalid={Boolean(touched.area && errors.area)}
            aria-describedby={touched.area && errors.area ? 'area-error' : undefined}
            placeholder="For example, North Ward"
            className={fieldClassName(Boolean(touched.area && errors.area))}
          />
          {touched.area && errors.area && (
            <p id="area-error" className="mt-1.5 text-sm text-rose-700">
              {errors.area}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Description <span className="text-rose-700">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={5}
            maxLength={2000}
            required
            aria-invalid={Boolean(touched.description && errors.description)}
            aria-describedby={
              touched.description && errors.description
                ? 'description-error'
                : 'description-hint'
            }
            placeholder="Share what is happening, where it is happening, and how it affects the community."
            className={`${fieldClassName(
              Boolean(touched.description && errors.description),
            )} resize-y`}
          />
          {touched.description && errors.description ? (
            <p id="description-error" className="mt-1.5 text-sm text-rose-700">
              {errors.description}
            </p>
          ) : (
            <p id="description-hint" className="mt-1.5 text-xs text-slate-500">
              Please provide at least 20 characters.
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="citizenName"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Your name <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="citizenName"
            name="citizenName"
            value={values.citizenName}
            onChange={handleChange}
            maxLength={80}
            autoComplete="name"
            placeholder="Leave blank to submit without your name"
            className={fieldClassName(false)}
          />
        </div>
      </div>

      {submitError && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {submitError}
        </p>
      )}
      {successMessage && (
        <div
          role="status"
          className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          {successMessage}{' '}
          <Link
            to="/suggestions"
            className="font-semibold underline underline-offset-2"
          >
            View suggestions
          </Link>
        </div>
      )}

      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Fields marked <span className="font-semibold text-rose-700">*</span> are
          required.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          <Send aria-hidden="true" size={16} />
          Submit suggestion
        </button>
      </div>
    </form>
  )
}

export default SuggestionForm
