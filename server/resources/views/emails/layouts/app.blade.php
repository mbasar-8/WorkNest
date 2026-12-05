<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title ?? config('app.name') }}</title>
</head>

<body style="margin:0;padding:40px 20px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#334155;">

    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
        <tr>
            <td align="center">

                <table role="presentation"
                    cellpadding="0"
                    cellspacing="0"
                    width="600"
                    style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;padding:40px;">

                    <tr>
                        <td align="center">

                            <img
                                src="{{ asset('logo.png') }}"
                                alt="WorkNest Logo"
                                width="64"
                                height="64"
                                style="display:block;margin-bottom:20px;">

                            <h1 style="margin:0;font-size:28px;color:#111827;">
                                {{ $title }}
                            </h1>

                        </td>
                    </tr>

                    <tr>
                        <td style="padding-top:32px;">

                            {{ $slot }}

                        </td>
                    </tr>

                    <tr>
                        <td style="padding-top:40px;border-top:1px solid #e5e7eb;">

                            <p style="margin:0 0 8px;">
                                Need help?
                            </p>

                            <p style="margin:0 0 24px;">
                                mominulbasar.dev@gmail.com
                            </p>

                            <p style="margin:0;color:#94a3b8;font-size:14px;">
                                © {{ date('Y') }} WorkNest. All rights reserved.
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>

</html>
