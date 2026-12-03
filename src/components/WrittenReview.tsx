/** The film title is the whole first line. The review text starts on the next line. */
export function WrittenReview({ title, text }: { title: string; text: string }) {
  return (
    <article className="written-review">
      <p className="written-review-title">{title}</p>
      <p className="written-review-body">{text}</p>
    </article>
  )
}
