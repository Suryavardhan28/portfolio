import { Box, Container, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const CAREER_START_DATE = new Date(2022, 6, 1); // July 2022

const getYearsOfExperience = (startDate: Date, now = new Date()): number => {
    let years = now.getFullYear() - startDate.getFullYear();
    const monthDiff = now.getMonth() - startDate.getMonth();
    if (
        monthDiff < 0 ||
        (monthDiff === 0 && now.getDate() < startDate.getDate())
    ) {
        years -= 1;
    }
    return Math.max(0, years);
};

const ProfessionalSummary = () => {
    const yearsOfExperience = getYearsOfExperience(CAREER_START_DATE);
    const [ref, inView] = useInView({
        triggerOnce: false,
        threshold: 0.2,
    });

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
            },
        },
    };

    return (
        <Box
            id="about"
            component="section"
            sx={{
                py: 12,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background gradient */}
            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background:
                        "radial-gradient(circle at bottom left, rgba(128, 90, 213, 0.1) 0%, transparent 60%)",
                    zIndex: 0,
                }}
            />

            <Container
                maxWidth={false}
                sx={{
                    position: "relative",
                    zIndex: 1,
                    px: { xs: 2, sm: 4, md: 8, lg: 12 },
                }}
            >
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            mb: 6,
                            textAlign: "center",
                            background:
                                "linear-gradient(45deg, #2DD4BF 30%, #805AD5 90%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        About Me
                    </Typography>

                    <Paper
                        elevation={0}
                        sx={{
                            p: 4,
                            bgcolor: "background.paper",
                            borderRadius: 4,
                            border: "1px solid",
                            borderColor: "divider",
                            backdropFilter: "blur(8px)",
                        }}
                    >
                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{
                                fontSize: "1.1rem",
                                lineHeight: 1.8,
                                mb: 3,
                            }}
                        >
                            Software Development Engineer III with{" "}
                            {yearsOfExperience}+ years of experience building
                            scalable enterprise applications and cloud
                            technologies. Demonstrated expertise in delivering
                            end-to-end, high-impact solutions and collaborating
                            across cross-functional teams in Agile environments.
                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{
                                fontSize: "1.1rem",
                                lineHeight: 1.8,
                                mb: 3,
                            }}
                        >
                            Currently as an SDE III at Amagi, I lead end-to-end
                            feature delivery for CLOUDPORT-the flagship
                            product-building its UI and Backend-for-Frontend
                            (BFF) layer while contributing to architecture and
                            technical design discussions across teams.
                            Previously at Betsol, I led development of a unified
                            telecommunications platform managing 100,000+
                            Toll-Free Numbers and 500,000+ DIDs, engineered
                            automated provisioning workflows, and implemented
                            security frameworks that improved operational
                            efficiency and application security.
                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{
                                fontSize: "1.1rem",
                                lineHeight: 1.8,
                            }}
                        >
                            I'm passionate about creating efficient, scalable
                            solutions and developer tooling-including API
                            Compass, an open-source IDE extension published on
                            the VS Code Marketplace and Open VSX (Cursor).
                            Having completed my Master's in Software Engineering
                            at BITS Pilani, I'm always eager to tackle complex
                            challenges and contribute to impactful projects.
                        </Typography>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default ProfessionalSummary;
