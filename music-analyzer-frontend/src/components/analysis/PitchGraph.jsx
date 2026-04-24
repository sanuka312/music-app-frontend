function PitchGraph({ points = [] }) {
  return <pre>{JSON.stringify(points, null, 2)}</pre>
}

export default PitchGraph
