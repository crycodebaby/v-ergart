import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_LINKS } from "@/lib/site-links";

/**
 * Google Kalender Termin-Button
 * 
 * Ersetzt den Calendly-Button mit einem einfachen Link 
 * zur Google Calendar Appointment Scheduling Seite.
 * 
 * Simpel, clean und conversion-optimiert.
 */

interface GoogleCalendarButtonProps {
    label?: string;
    variant?: "default" | "outline" | "ghost";
    className?: string;
    /** Zeigt zusätzlichen Beschreibungstext unter dem Button */
    showDescription?: boolean;
}

export default function GoogleCalendarButton({
    label = "Termin buchen",
    variant = "default",
    className = "",
    showDescription = false,
}: GoogleCalendarButtonProps) {
    return (
        <div className={showDescription ? "text-center" : ""}>
            <Button
                asChild
                variant={variant}
                className={`inline-flex items-center gap-2 ${className}`}
            >
                <Link
                    href={SITE_LINKS.external.googleCalendarBooking}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="calendar-booking"
                >
                    <CalendarDays size={20} aria-hidden="true" />
                    {label}
                </Link>
            </Button>

            {showDescription && (
                <p className="mt-2 text-sm text-muted-foreground">
                    Wählen Sie einen freien Termin in meinem Kalender
                </p>
            )}
        </div>
    );
}
