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
            introClassName="mt-4 max-w-xl leading-7 text-forest-soft"
            image="/images/setup/usb-insert.png"
            imageAlt="USB-C cable being connected to the port on the WiggleTug base"
            imageLabel="Power up"
            priority
            imageFrameClassName="bg-cream-deep"
        >
            <ol className="mt-7 space-y-5">
                <ListItem number={1} className="flex items-center gap-4">
                    <p>Unpack your WiggleTug and find the recessed{" "}
                    <strong className="text-forest">USB-C port</strong> on the
                    lower-left side of the matte charcoal base.</p>
                </ListItem>
                <ListItem number={2} className="flex items-center gap-4">
                    <p>Connect the included USB-C cable to a standard mobile phone
                    charger rated <strong className="text-forest">5V/2A</strong>.</p>
                </ListItem>
                <ListItem number={3} className="flex items-center gap-4">
                    <p>Charge until the battery icon on the top OLED display shows
                    full. One full charge delivers{" "}
                    <strong className="text-forest">2 to 3 days</strong> of
                    scheduled play cycles.</p>
                </ListItem>
            </ol>
            <p className="mt-7 rounded-lg border border-tangerine/30 bg-tangerine/5 px-5 py-4 text-sm leading-6 text-forest">
                <strong>Before play:</strong> Always unplug the cable before your
                dog uses WiggleTug.
            </p>
        </GuideSteps>
    );
};

export default Charge;