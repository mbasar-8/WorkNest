<x-mail::message>
    # {{ $title }}

    Hello {{ $user->name }},

    {{ $message }}

    <x-mail::panel>

        # {{ $otp }}

    </x-mail::panel>

    This verification code will expire in **{{ $expiryMinutes }} minutes**.

    If you did not request this email, you can safely ignore it.

    Regards,

    **WorkNest Team**

    ---

    Need help?

    mominulbasar.dev@gmail.com

</x-mail::message>
