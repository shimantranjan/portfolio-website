"use client";

import { SectionWrapper, SectionHeader } from "../ui/SectionWrapper";
import { GitHubCalendar } from "react-github-calendar";

export const GithubSection = () => {
    return (
        <SectionWrapper>
            <SectionHeader
                title="GitHub Contributions"
                subtitle="My daily open-source activity and code commitments."
            />

            <div className="mt-12 glass rounded-2xl p-6 md:p-10 flex justify-center overflow-x-auto border border-white/10 shadow-2xl">
                <div className="min-w-max">
                    <GitHubCalendar
                        username="shimantranjan"
                        colorScheme="dark"
                        theme={{
                            dark: ["#161b22", "#005a32", "#238b45", "#41ab5d", "#00F5A0"],
                        }}
                        fontSize={14}
                        blockSize={14}
                        blockMargin={6}
                    />
                </div>
            </div>
        </SectionWrapper>
    );
};
