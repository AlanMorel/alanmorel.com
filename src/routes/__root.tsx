import ThemeSwitcher from "@/src/components/other/ThemeSwitcher.tsx";
import Providers from "@/src/helpers/client/Providers.tsx";
import { getTheme } from "@/src/helpers/server/ServerFunctions.ts";
import styles from "@/src/styles.css?url";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactElement, ReactNode } from "react";

export const Route = createRootRoute({
    loader: async () => {
        const theme = await getTheme();

        return { theme };
    },
    head: () => ({
        meta: [
            {
                name: "robots",
                content: "noindex"
            }
        ],
        links: [
            {
                rel: "stylesheet",
                href: styles
            }
        ]
    }),
    shellComponent: RootComponent
});

function RootComponent({ children }: Readonly<{ children: ReactNode }>): ReactElement {
    const { theme } = Route.useLoaderData();

    return (
        <html className="font-text" lang="en" suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body className="font-text m-0">
                <Providers initialTheme={theme}>
                    {children}
                    <ThemeSwitcher />
                </Providers>
                <Scripts />
            </body>
        </html>
    );
}
