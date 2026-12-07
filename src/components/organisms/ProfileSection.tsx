import ProfilePictureWithBow from "../molecules/ProfilePictureWithBow";

export default function ProfileSection() {
  return (
    <div className="flex gap-5 items-center">
      <ProfilePictureWithBow />
      <p className="flex flex-col">
        <span className="font-bold text-ink text-3xl">Sara Lee</span>
        <span className="font-medium text-muted-text">@saltpills</span>
      </p>
    </div>
  )
}
