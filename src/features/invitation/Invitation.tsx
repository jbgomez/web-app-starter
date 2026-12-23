import { ArrowLeft, ArrowRight, Sparkle } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { CopyInvitationLink } from "./CopyInvitationLink";
import { Landscape } from "./Landscape";
import type { InvitationView } from "./presenter";
import "./invitation.css";

export function Invitation({
  invitation,
  details = false,
}: {
  invitation: InvitationView;
  details?: boolean;
}) {
  return (
    <article className="postcard">
      <Landscape />
      <div className="letter">
        <div className="occasion">
          <Sparkle fill="currentColor" aria-hidden size={16} />
          {details ? "Evening details" : invitation.timingLabel}
          <Sparkle fill="currentColor" aria-hidden size={16} />
        </div>
        <h1>{invitation.title}</h1>
        <p className="when">
          <time dateTime={invitation.dateTime}>
            {invitation.dateLabel}
            <br />
            {invitation.timeLabel}
          </time>{" "}
          · {invitation.place}
        </p>
        {(details || invitation.description) && (
          <p className="message">
            {details ? invitation.details : invitation.description}
          </p>
        )}
        <CopyInvitationLink url={invitation.shareUrl} />
        <Link
          to={details ? "/" : "/details"}
          className={buttonVariants({ variant: "link" })}
        >
          {details ? (
            <>
              <ArrowLeft size={17} aria-hidden />
              Back to invitation
            </>
          ) : (
            <>
              Evening details
              <ArrowRight size={17} aria-hidden />
            </>
          )}
        </Link>
      </div>
    </article>
  );
}
