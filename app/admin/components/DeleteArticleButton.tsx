"use client";

export default function DeleteArticleButton({ id, title, csrf }: { id: number; title: string; csrf: string }) {
  return <form action={`/api/admin/articles/${id}`} method="post" onSubmit={(event) => { if (!window.confirm(`Delete “${title}”? This cannot be undone.`)) event.preventDefault(); }}><input type="hidden" name="intent" value="delete"/><input type="hidden" name="_csrf" value={csrf}/><button type="submit" className="dangerLink">Delete</button></form>;
}
