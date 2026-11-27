import DescriptionIcon from "@mui/icons-material/Description";
import ExtensionIcon from "@mui/icons-material/Extension";
import GitHubIcon from "@mui/icons-material/GitHub";
import {
    Box,
    Button,
    Chip,
    Container,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface ExtensionItem {
    name: string;
    identifier: string;
    tagline: string;
    description: string;
    frameworks: string[];
    marketplaces: string[];
    githubLink: string;
    readmeLink: string;
    vscodeLink: string;
    openVsxLink: string;
}

const extensions: ExtensionItem[] = [
    {
        name: "API Compass",
        identifier: "surya-v.apicompass",
        tagline: "Automated API Route Visualizer for VS Code & Cursor",
        description:
            "An open-source IDE extension that automatically discovers, visualizes, and helps developers navigate REST API endpoints across multi-framework codebases directly inside the editor.",
        frameworks: [
            "Express",
            "NestJS",
            "FastAPI",
            "Flask",
            "Django",
            "Go / Gin",
        ],
        marketplaces: [
            "VS Code Marketplace",
            "Open VSX (Cursor)",
            "MIT License",
        ],
        githubLink: "https://github.com/Suryavardhan28/apicompass",
        readmeLink:
            "https://github.com/Suryavardhan28/apicompass/blob/main/README.md",
        vscodeLink:
            "https://marketplace.visualstudio.com/items?itemName=surya-v.apicompass",
        openVsxLink: "https://open-vsx.org/extension/surya-v/apicompass",
    },
];

const Extensions = () => {
    const [ref, inView] = useInView({
        triggerOnce: false,
        threshold: 0.1,
    });

    const containerVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: "easeOut",
            },
        },
    };

    return (
        <Box
            id="extensions"
            component="section"
            sx={{
                py: 10,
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
                        "radial-gradient(circle at top right, rgba(45, 212, 191, 0.1) 0%, transparent 60%)",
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
                        Published Extensions
                    </Typography>

                    <Stack spacing={4}>
                        {extensions.map((ext) => (
                            <Paper
                                key={ext.identifier}
                                elevation={0}
                                sx={{
                                    p: { xs: 3, md: 4 },
                                    bgcolor: "background.paper",
                                    borderRadius: 4,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backdropFilter: "blur(8px)",
                                    transition:
                                        "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow: (theme) => theme.shadows[4],
                                    },
                                }}
                            >
                                <Stack
                                    direction={{ xs: "column", md: "row" }}
                                    justifyContent="space-between"
                                    alignItems={{
                                        xs: "flex-start",
                                        md: "center",
                                    }}
                                    spacing={2}
                                    sx={{ mb: 2 }}
                                >
                                    <Box>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1.5}
                                            sx={{ mb: 0.5 }}
                                        >
                                            <ExtensionIcon color="primary" />
                                            <Typography
                                                variant="h4"
                                                color="primary.main"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {ext.name}
                                            </Typography>
                                        </Stack>
                                        <Typography
                                            variant="subtitle1"
                                            color="text.secondary"
                                        >
                                            {ext.tagline} •{" "}
                                            <Box
                                                component="span"
                                                sx={{
                                                    fontFamily: "monospace",
                                                    fontSize: "0.9em",
                                                }}
                                            >
                                                {ext.identifier}
                                            </Box>
                                        </Typography>
                                    </Box>

                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        useFlexGap
                                        flexWrap="wrap"
                                    >
                                        {ext.marketplaces.map((badge) => (
                                            <Chip
                                                key={badge}
                                                label={badge}
                                                size="small"
                                                color="primary"
                                                variant="outlined"
                                                sx={{ borderRadius: "16px" }}
                                            />
                                        ))}
                                    </Stack>
                                </Stack>

                                <Typography
                                    variant="body1"
                                    color="text.primary"
                                    sx={{
                                        fontSize: "1.05rem",
                                        lineHeight: 1.8,
                                        mb: 3,
                                    }}
                                >
                                    {ext.description}
                                </Typography>

                                <Stack
                                    direction="row"
                                    spacing={1}
                                    useFlexGap
                                    flexWrap="wrap"
                                    alignItems="center"
                                    sx={{ mb: 3 }}
                                >
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ fontWeight: 600, mr: 0.5 }}
                                    >
                                        Frameworks:
                                    </Typography>
                                    {ext.frameworks.map((framework) => (
                                        <Chip
                                            key={framework}
                                            label={framework}
                                            size="small"
                                            sx={{
                                                bgcolor: "background.default",
                                                color: "text.primary",
                                                borderRadius: "16px",
                                                border: "1px solid",
                                                borderColor: "divider",
                                            }}
                                        />
                                    ))}
                                </Stack>

                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={1.5}
                                    useFlexGap
                                    flexWrap="wrap"
                                >
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        startIcon={<ExtensionIcon />}
                                        href={ext.vscodeLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{
                                            borderRadius: "8px",
                                            "&:hover": {
                                                backgroundColor: "inherit",
                                                opacity: 0.9,
                                                color: "white",
                                            },
                                        }}
                                    >
                                        VS Code Marketplace
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        startIcon={<ExtensionIcon />}
                                        href={ext.openVsxLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{
                                            borderRadius: "8px",
                                            "&:hover": {
                                                backgroundColor: "inherit",
                                                opacity: 0.9,
                                                color: "white",
                                            },
                                        }}
                                    >
                                        Cursor (Open VSX)
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="primary"
                                        startIcon={<GitHubIcon />}
                                        href={ext.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ borderRadius: "8px" }}
                                    >
                                        GitHub
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="primary"
                                        startIcon={<DescriptionIcon />}
                                        href={ext.readmeLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ borderRadius: "8px" }}
                                    >
                                        README
                                    </Button>
                                </Stack>
                            </Paper>
                        ))}
                    </Stack>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Extensions;
