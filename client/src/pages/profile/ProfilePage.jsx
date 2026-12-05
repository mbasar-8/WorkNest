import ProfileForm from "../../components/profile/ProfileForm";

export default function ProfilePage() {
    return (
        <section className="mx-auto max-w-3xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    View and update your profile information.
                </p>
            </div>

            <ProfileForm />
        </section>
    );
}
