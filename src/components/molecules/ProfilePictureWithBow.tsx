import ProfilePictureDisplay from "../atoms/ProfilePictureDisplay";

export default function ProfilePictureWithBow() {
  return (
    <div className="relative inline-block shrink-0">
      <ProfilePictureDisplay />
      <img
        src="/pfp/pink_bow.png"
        alt=""
        className="pointer-events-none absolute -right-4 -top-2 w-15 rotate-35"
      />
    </div>
  )
}
