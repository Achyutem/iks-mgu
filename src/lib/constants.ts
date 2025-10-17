import { BookText,Users,FlaskConical,Handshake,Lightbulb } from 'lucide-react';

export const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#objectives", label: "Objectives" },
    { href: "#team", label: "Team" },
    { href: "#activities", label: "Activities" },
];

export const projectObjectives = [
    {
        icon: BookText,
        title: "Literature Review",
        description: "Comprehensive review of Ayurvedic texts on inflammation & wounds.",
    },
    {
        icon: FlaskConical,
        title: "Scientific Validation",
        description: "Validation of remedies through in silico, in vitro, and clinical studies.",
    },
    {
        icon: Users,
        title: "Community Research",
        description: "Engaging with communities through research, training, and outreach programs.",
    },
    {
        icon: Lightbulb,
        title: "Student Engagement",
        description: "Fostering innovation via hackathons, workshops, and student projects.",
    },
    {
        icon: Handshake,
        title: "Knowledge Dissemination",
        description: "Sharing findings through publications and a dedicated digital repository.",
    },
];

export const team = {
    patron: {
        name: "Shri Yogi Adityanath ji",
        title: "Honourable Chancellor, MGUG",
    },
    advisoryBoard: [
        { name: "Dr. Surinder Singh", title: "Honourable VC, MGUG" },
        { name: "Dr. Pradeep Rao", title: "Registrar, MGUG" },
    ],
    investigators: [
        {
            role: "Principal Investigator",
            name: "Dr. Giridhar Vedantam",
            department: "Guru Gorakhnath Institute of Medical Sciences (Faculty of Ayurveda)",
        },
        {
            role: "Co-Principal Investigator",
            name: "Dr. Raghu Ram Achar",
            department: "Department of Biochemistry",
        },
        {
            role: "Co-Principal Investigator",
            name: "Dr. Priya S Nair",
            department: "Department of Kriya Sharira",
        },
        {
            role: "Co-Principal Investigator",
            name: "Dr. Sadhvi Nandan Pandey",
            department: "Department of Sanskrit, Samhita & Siddhanta",
        },
    ],
};