import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import Input from "../ui/Input";
import Label from "../ui/Label";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import FormError from "../ui/FormError";

import { profileSchema } from "../../schemas/profile/profileSchema";
import {
    getProfile,
    updateProfile,
} from "../../api/profile";

export default function ProfileForm() {
    const [loading, setLoading] = useState(true);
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
        defaultValues: {
            avatar: "",
            phone: "",
            bio: "",
            timezone: "",
        },
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await getProfile();

                const profile = response.data;

                setAccount({
                    name: profile.user.name,
                    email: profile.user.email,
                });

                reset({
                    avatar: profile.avatar ?? "",
                    phone: profile.phone ?? "",
                    bio: profile.bio ?? "",
                    timezone: profile.timezone ?? "",
                });
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [reset]);

    const onSubmit = async (data) => {
        try {
            const response = await updateProfile(data);

            reset({
                avatar: response.data.avatar ?? "",
                phone: response.data.phone ?? "",
                bio: response.data.bio ?? "",
                timezone: response.data.timezone ?? "",
            });

            toast.success(response.message);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update profile."
            );
        }
    };

    if (loading) {
        return (
            <p className="text-sm text-gray-500">
                Loading profile...
            </p>
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
        >

            <section className="space-y-5">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Account Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Your account information is managed by WorkNest.
                    </p>
                </div>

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
            </section>

            <section className="space-y-5 border-t border-gray-200 pt-8">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Profile Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Update your personal profile information.
                    </p>
                </div>

                <div>
                    <Label htmlFor="avatar">
                        Avatar URL
                    </Label>

                    <Input
                        id="avatar"
                        type="text"
                        placeholder="https://example.com/avatar.jpg"
                        {...register("avatar")}
                    />

                    <FormError
                        message={errors.avatar?.message}
                    />
                </div>

                <div>
                    <Label htmlFor="phone">
                        Phone
                    </Label>

                    <Input
                        id="phone"
                        type="text"
                        placeholder="Enter your phone number"
                        {...register("phone")}
                    />

                    <FormError
                        message={errors.phone?.message}
                    />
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
                    />

                    <FormError
                        message={errors.timezone?.message}
                    />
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
                    />

                    <FormError
                        message={errors.bio?.message}
                    />
                </div>

            </section>

            <div className="flex justify-end">
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-auto px-8"
                >
                    {isSubmitting
                        ? "Saving..."
                        : "Save Changes"}
                </Button>
            </div>
        </form>
    );
}
