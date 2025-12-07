import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
    IconHome,
    IconMap2,
    IconCompass,
    IconCalendarEvent,
    IconBuildingMonument,
    IconMapPin,
    IconCpu,
} from "@tabler/icons-react";

export function FloatingNavbar() {
    const links = [
        {
            title: "Home",
            icon: (
                <IconHome className="h-full w-full text-primary dark:text-primary" />
            ),
            href: "/",
        },
        {
            title: "Things to Do",
            icon: (
                <IconCompass className="h-full w-full text-primary dark:text-primary" />
            ),
            href: "/things-to-do",
        },
        {
            title: "Plan Your Trip",
            icon: (
                <IconMap2 className="h-full w-full text-primary dark:text-primary" />
            ),
            href: "/plan",
        },
        {
            title: "IT Hub",
            icon: (
                <IconCpu className="h-full w-full text-primary dark:text-primary" />
            ),
            href: "/it-hub",
        },
        {
            title: "Events",
            icon: (
                <IconCalendarEvent className="h-full w-full text-primary dark:text-primary" />
            ),
            href: "/events",
        },
    ];

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <FloatingDock
                mobileClassName="translate-y-0"
                items={links}
            />
        </div>
    );
}
