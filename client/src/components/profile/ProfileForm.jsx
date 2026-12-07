import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import {
    UserRound,
    Save,
    RefreshCw,
    AlertCircle,
} from "lucide-react";

import Input from "../ui/Input";
import Label from "../ui/Label";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import FormError from "../ui/FormError";
import Card from "../ui/Card";

import { profileSchema } from "../../schemas/profile/profileSchema";
import { getProfile, updateProfile } from "../../api/profile";

const defaultValues = {
    avatar: "",
    phone: "",
    bio: "",
    timezone: "",
};

function ProfileFormSkeleton() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="rounded-xl border border-border bg-white p-6">
                <div className="h-5 w-40 rounded bg-gray-200" />
                <div className="mt-6 space-y-5">
                    <div className="h-11 rounded-lg bg-gray-100" />
                    <div className="h-11 rounded-lg bg-gray-100" />
                </div>
            </div>

            <div className="rounded-xl border border-border bg-white p-6">
                <div className="h-5 w-44 rounded bg-gray-200" />
                <div className="mt-6 space-y-5">
                    <div className="h-11 rounded-lg bg-gray-100" />
                    <div className="h-11 rounded-lg bg-gray-100" />
                    <div className="h-11 rounded-lg bg-gray-100" />
                    <div className="h-28 rounded-lg bg-gray-100" />
                </div>
            </div>
        </div>
    );
}

export default function ProfileForm() {
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [loadAttempt, setLoadAttempt] = useState(0);

    const [account, setAccount] = useState({
        name: "",
        email: "",
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(profileSchema),
        defaultValues,
    });

    useEffect(() => {
        let isActive = true;

        const fetchProfile = async () => {
            setLoading(true);
            setLoadError(false);

            try {
                const response = await getProfile();
                const profile = response.data;

                if (!isActive) return;

                setAccount({
                    name: profile.user?.name ?? "",
                    email: profile.user?.email ?? "",
                });

                reset({
                    avatar: profile.avatar ?? "",
                    phone: profile.phone ?? "",
                    bio: profile.bio ?? "",
                    timezone: profile.timezone ?? "",
                });
            } catch (error) {
                if (isActive) {
                    setLoadError(true);

                    toast.error(
                        error.response?.data?.message ||
                        "Failed to load profile."
                    );
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchProfile();

        return () => {
            isActive = false;
        };
    }, [reset, loadAttempt]);

    const onSubmit = async (data) => {
        try {
            const response = await updateProfile(data);
            const updatedProfile = response.data ?? {};

            reset({
                avatar: updatedProfile.avatar ?? data.avatar ?? "",
                phone: updatedProfile.phone ?? data.phone ?? "",
                bio: updatedProfile.bio ?? data.bio ?? "",
                timezone: updatedProfile.timezone ?? data.timezone ?? "",
            });

            if (updatedProfile.user) {
                setAccount({
                    name: updatedProfile.user.name ?? account.name,
                    email: updatedProfile.user.email ?? account.email,
                });
            }

            toast.success(
                response.message || "Profile updated successfully."
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update profile."
            );
        }
    };

    if (loading) {
        return <ProfileFormSkeleton />;
    }

    if (loadError) {
        return (
            <Card padding="lg">
                <div className="flex flex-col items-center py-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                        <AlertCircle
                            size={24}
                            className="text-red-600"
                        />
                    </div>

                    <h2 className="mt-4 text-lg font-semibold text-text-primary">
                        Unable to load your profile
                    </h2>

                    <p className="mt-2 max-w-sm text-sm leading-6 text-text-secondary">
                        We couldn't retrieve your profile information.
                        Please check your connection and try again.
                    </p>

                    <Button
                        type="button"
                        fullWidth={false}
                        className="mt-5"
                        onClick={() => setLoadAttempt((value) => value + 1)}
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </Button>
                </div>
            </Card>
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >
            <Card padding="lg" gap="5">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                        <UserRound
                            size={20}
                            className="text-brand-600"
                        />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-text-primary">
                            Account Information
                        </h2>

                        <p className="mt-1 text-sm text-text-secondary">
                            Your account identity and email address.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <Label htmlFor="name">
                            Full Name
                        </Label>

                        <Input
                            id="name"
                            type="text"
                            value={account.name}
                            disabled
                            readOnly
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">
                            Email Address
                        </Label>

                        <Input
                            id="email"
                            type="email"
                            value={account.email}
                            disabled
                            readOnly
                        />
                    </div>
                </div>

                <p className="text-xs leading-5 text-text-secondary">
                    Account name and email are managed through your
                    WorkNest account settings.
                </p>
            </Card>

            <Card padding="lg" gap="5">
                <div>
                    <h2 className="text-base font-semibold text-text-primary">
                        Profile Information
                    </h2>

                    <p className="mt-1 text-sm text-text-secondary">
                        Customize how your profile information is displayed.
                    </p>
                </div>

                <div className="space-y-5">
                    <div>
                        <Label htmlFor="avatar">
                            Avatar URL
                        </Label>

                        <Input
                            id="avatar"
                            type="url"
                            placeholder="https://example.com/avatar.jpg"
                            {...register("avatar")}
                            disabled={isSubmitting}
                        />

                        <FormError message={errors.avatar?.message} />
                    </div>

                    <div>
                        <Label htmlFor="phone">
                            Phone Number
                        </Label>

                        <Input
                            id="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                            {...register("phone")}
                            disabled={isSubmitting}
                        />

                        <FormError message={errors.phone?.message} />
                    </div>

                    <div>
                        <Label htmlFor="timezone">
                            Timezone
                        </Label>

                        <Input
                            id="timezone"
                            type="text"
                            placeholder="Asia/Dhaka"
                            {...register("timezone")}
                            disabled={isSubmitting}
                        />

                        <FormError message={errors.timezone?.message} />
                        <p className="mt-1.5 text-xs text-text-secondary">
                            Example: Asia/Dhaka, Europe/London, UTC
                        </p>
                    </div>

                    <div>
                        <Label htmlFor="bio">
                            Bio
                        </Label>

                        <Textarea
                            id="bio"
                            rows={5}
                            placeholder="Tell us a little about yourself..."
                            {...register("bio")}
                            disabled={isSubmitting}
                        />

                        <FormError message={errors.bio?.message} />
                    </div>
                </div>
            </Card>

            <div className="flex justify-end">
                <Button
                    type="submit"
                    fullWidth={false}
                    disabled={isSubmitting}
                    loading={isSubmitting}
                    loadingText="Saving Changes..."
                    className="min-w-40"
                >
                    <Save size={16} />
                    Save Changes
                </Button>
            </div>
        </form>
    );
}
