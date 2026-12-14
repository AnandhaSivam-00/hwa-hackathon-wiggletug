import GuideSteps from "@/app/(site)/_components/guide-steps";

/** Step 03: attach chew toys and extend the rope. */
const Customize = () => {
    return (
        <GuideSteps
            id="customize"
            number="03"
            stepLabel="Step 03 · mix up the play"
            title="A little tug, a lot of texture."
            intro="The braided cotton safety rope comes with slide-on cylindrical rubber coupler sleeves. Add a new texture or extend the reach to suit your room and your dog."
            image="/images/setup/attachments-placing.webp"
            imageAlt="A teal rubber chew toy being attached to the rope through a cylindrical coupler sleeve"
            imageLabel="Make it your dog&apos;s"
            imageFrameClassName="bg-accent-soft"
            imagePosition="right"
        >
                    <div className="mt-8 space-y-6">
                        <div className="border-l-2 border-primary pl-5">
                            <h3 className="font-display text-2xl text-foreground">
                                Add a chew toy
                            </h3>
                            <p className="mt-2 leading-7 text-muted-foreground">
                                Thread the short attachment cord of the mint-teal rubber
                                chew bone or ribbed orange chew ball through the reinforced
                                side port of a cylindrical sleeve. Pull gently to check for
                                a snug lock.
                            </p>
                        </div>
                        <div className="border-l-2 border-accent pl-5">
                            <h3 className="font-display text-2xl text-foreground">
                                Extend the rope
                            </h3>
                            <p className="mt-2 leading-7 text-muted-foreground">
                                For a longer sweep in larger rooms or for bigger breeds,
                                slide an open cylindrical extension sleeve onto the rope to
                                link a second braided rope section securely.
                            </p>
                        </div>
                        <div className="rounded-lg bg-accent-soft/70 px-5 py-4">
                            <p className="text-sm leading-6 text-muted-foreground">
                                <strong className="text-foreground">Keep the balance:</strong>{" "}
                                Space sleeves evenly along the zig-zag rope so the weight
                                stays balanced and the rope glides smoothly without
                                tangling.
                            </p>
                        </div>
                    </div>
        </GuideSteps>
    );
};

export default Customize;