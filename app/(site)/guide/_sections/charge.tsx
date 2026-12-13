import GuideSteps from "@/app/(site)/_components/guide-steps";
import ListItem from "@/app/(site)/_components/list-item";

/** Step 01: charge the motor unit before play. */
const Charge = () => {
    return (
        <GuideSteps
            id="charge"
            number="01"
            stepLabel="Start here · about 1 minute"
            title="Give it a little charge."
            intro="A full battery keeps the fun on schedule, even when you&apos;re away from home."
            introClassName="mt-4 max-w-xl leading-7 text-muted-foreground"
            image="/images/setup/usb-insert.webp"
            imageAlt="USB-C cable being connected to the port on the WiggleTug base"
            imageLabel="Power up"
            priority
            imageFrameClassName="bg-accent-soft"
        >
            <ol className="mt-7 space-y-5">
                <ListItem number={1} className="flex items-center gap-4">
                    <p>Unpack your WiggleTug and find the recessed{" "}
                    <strong className="text-foreground">USB-C port</strong> on the
                    lower-left side of the matte charcoal base.</p>
                </ListItem>
                <ListItem number={2} className="flex items-center gap-4">
                    <p>Connect the included USB-C cable to a standard mobile phone
                    charger rated <strong className="text-foreground">5V/2A</strong>.</p>
                </ListItem>
                <ListItem number={3} className="flex items-center gap-4">
                    <p>Charge until the battery icon on the top OLED display shows
                    full. One full charge delivers{" "}
                    <strong className="text-foreground">2 to 3 days</strong> of
                    scheduled play cycles.</p>
                </ListItem>
            </ol>
            <p className="mt-7 rounded-lg border border-primary/30 bg-primary/5 px-5 py-4 text-sm leading-6 text-foreground">
                <strong>Before play:</strong> Always unplug the cable before your
                dog uses WiggleTug.
            </p>
        </GuideSteps>
    );
};

export default Charge;