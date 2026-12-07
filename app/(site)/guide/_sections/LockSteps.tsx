import GuideSteps from "@/app/(site)/_components/guide-steps";
import ListItem from "@/app/(site)/_components/list-item";

const LockSteps = () => {
    return (
        <>
            <GuideSteps
                id="lock-display"
                number="01"
                title="Lock the display & controls."
                intro="Set the Timer, Spring, and Speed modes first. Once your play schedule feels right, freeze the controls with a single press."
                image="/images/locks/product-lock-1.png"
                imageAlt="A finger presses a silicone button below the WiggleTug OLED display"
                imageLabel="One press to engage"
                priority
                className="bg-cream"
            >
                <ol className="mt-7 space-y-5">
                    <ListItem 
                        number={1}
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Find the <strong className="text-forest">Lock button</strong>:
                        the second circular silicone button from the left, right beside
                        Power beneath the OLED screen.</p>
                    </ListItem>
                    <ListItem 
                        number={2}
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Press the Lock button <strong className="text-forest">once</strong>{" "}
                        firmly.</p>
                    </ListItem>
                    <ListItem 
                        number={3}
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Check for the crisp white{" "}
                        <strong className="text-forest">closed padlock icon</strong> on
                        the OLED display. All five buttons and display settings are now
                        frozen.</p>
                    </ListItem>
                </ol>
            </GuideSteps>

            <GuideSteps
                id="paw-proof"
                number="02"
                title="Let paws play. Settings stay."
                intro="While the closed padlock icon is active, WiggleTug ignores every accidental nose boop or paw press, so your chosen play schedule can carry on."
                image="/images/locks/product-lock-2.png"
                imageAlt="A dog's paw rests on the locked WiggleTug screen while the closed padlock icon remains visible"
                imageLabel="Paw-proof protection"
                className="bg-cream-deep/60"
            >
                <ul className="mt-7 space-y-5">
                    <li className="border-l-2 border-tangerine pl-5">
                        <h3 className="font-display text-2xl text-forest">
                            Full button freeze
                        </h3>
                        <p className="mt-1 leading-6 text-forest-soft">
                            Power, Timer, Spring, and Speed presses are ignored while
                            locked. They won&apos;t turn the unit off, change oscillation
                            speed, or cancel the workday timer.
                        </p>
                    </li>
                    <li className="border-l-2 border-honey pl-5">
                        <h3 className="font-display text-2xl text-forest">
                            Screen confirmation
                        </h3>
                        <p className="mt-1 leading-6 text-forest-soft">
                            If your dog steps on any button, the OLED briefly lights the
                            closed padlock icon to show the lock is holding, then dims
                            smoothly to save battery.
                        </p>
                    </li>
                    <li className="border-l-2 border-olive pl-5">
                        <h3 className="font-display text-2xl text-forest">
                            Uninterrupted play
                        </h3>
                        <p className="mt-1 leading-6 text-forest-soft">
                            The internal motor and toggleable spring continue following
                            your chosen schedule without stopping.
                        </p>
                    </li>
                </ul>
            </GuideSteps>

            <GuideSteps
                id="unlock"
                number="03"
                title="Three taps. You’re back in."
                intro="One or two accidental paw taps won’t unlock WiggleTug. An intentional rhythm from you will."
                image="/images/locks/product-lock-4.png"
                imageAlt="Two illuminated progress dots appear below the closed padlock during the triple-press unlock sequence"
                imageLabel="Watch the dots fill in"
                className="bg-cream"
            >
                <ol className="mt-7 space-y-5">
                    <ListItem 
                        number={1}
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Place a finger on the Lock button, second from the left.</p>
                    </ListItem>
                    <ListItem 
                        number={2}
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Press it <strong className="text-forest">three times continuously</strong>{" "}
                        in a steady rhythm, within roughly two seconds total.</p>
                    </ListItem>
                    <ListItem 
                        number={3}
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Watch for three crisp white progress dots beneath the padlock,
                        one for each continuous press. On the third press, the icon
                        opens and full control returns.</p>
                    </ListItem>
                </ol>
                <p className="mt-7 rounded-lg border border-tangerine/30 bg-tangerine/5 px-5 py-4 text-sm leading-6 text-forest">
                    <strong>Missed the rhythm?</strong> If you pause for more than one
                    second between taps, the progress dots reset automatically. Start
                    again with three continuous presses.
                </p>
            </GuideSteps>

            <GuideSteps
                id="relock"
                number="04"
                title="Make your tweaks. Lock it back."
                intro="With the open padlock icon active, you have full control again. Update the play session, then re-engage the paw-proof guard before you leave."
                image="/images/locks/product-lock-3.png"
                imageAlt="The WiggleTug OLED display shows an open padlock icon after a successful triple-press unlock"
                imageLabel="Open means ready"
                className="bg-cream-deep/60"
            >
                <ol className="mt-7 space-y-5">
                    <ListItem 
                        number={1} 
                        markerClassName="bg-sand"
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>Freely press Power, Timer, Spring, or Speed to change the
                        oscillation speed, switch spring resistance on or off, or power
                        down the unit.</p>
                    </ListItem>
                    <ListItem 
                        number={2} 
                        markerClassName="bg-sand"
                        className="flex items-center gap-4"
                        contentClassName="leading-6 text-forest-soft"
                    >
                        <p>When you&apos;re finished adjusting settings, press the Lock
                        button <strong className="text-forest">once</strong> to engage
                        the paw-proof guard again.</p>
                    </ListItem>
                </ol>
            </GuideSteps>
        </>
    );
};

export default LockSteps;