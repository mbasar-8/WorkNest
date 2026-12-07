import { UserRound } from "lucide-react";

import ProfileForm from "../../components/profile/ProfileForm";

export default function ProfilePage() {
    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <section>
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50">
                        <UserRound
                            size={22}
                            className="text-brand-600"
                        />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                            My Profile
                        </h1>

                        <p className="mt-1 text-sm text-text-secondary">
                            Manage your personal information and profile
                            preferences.
                        </p>
                    </div>
                </div>
            </section>

            <ProfileForm />
        </div>
    );
}
