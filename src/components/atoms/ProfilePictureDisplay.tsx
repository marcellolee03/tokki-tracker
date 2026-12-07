export default function ProfilePictureDisplay() {
  return (
    <div className="size-28 overflow-hidden rounded-lg">
      <img
        src="/pfp/miffy.jpg"
        alt="Cute profile picture"
        className="size-full object-cover"
      />
    </div>
  )
}