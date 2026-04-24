function NoteTimeline({ notes = [] }) {
  return (
    <ul>
      {notes.map((note) => (
        <li key={`${note.name}-${note.start}`}>{note.name}</li>
      ))}
    </ul>
  )
}

export default NoteTimeline
