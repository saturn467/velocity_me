export type CatalogCard = {
    id: string;
    front: string;
    back: string;
};

export type CatalogDeck = {
    id: string;
    name: string;
    tag: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    description: string;
    cards: CatalogCard[];
};

export const placeholderDecks: CatalogDeck[] = [
    {
        id: "deck-1",
        name: "Everyday Essentials",
        tag: "Daily Life",
        level: "Beginner",
        description: "Useful vocabulary for everyday situations.",
        cards: [
            { id: "1", front: "la maison", back: "the house" },
            { id: "2", front: "la rue", back: "the street" },
            { id: "3", front: "le travail", back: "work" },
            { id: "4", front: "la journée", back: "the day" },
            { id: "5", front: "le besoin", back: "the need" },
        ],
    },
    {
        id: "deck-2",
        name: "Food and Dining",
        tag: "Food & Drink",
        level: "Beginner",
        description: "Order food and talk about what you eat.",
        cards: [
            { id: "6", front: "la nourriture", back: "food" },
            { id: "7", front: "le repas", back: "the meal" },
            { id: "8", front: "la boisson", back: "the drink" },
            { id: "9", front: "commander", back: "to order" },
            { id: "10", front: "la cuisson", back: "the cooking" },
        ],
    },
    {
        id: "deck-3",
        name: "Travel and Transport",
        tag: "Travel",
        level: "Beginner",
        description: "Get around and make travel arrangements.",
        cards: [
            { id: "11", front: "le trajet", back: "the journey" },
            { id: "12", front: "le billet", back: "the ticket" },
            { id: "13", front: "la gare", back: "the station" },
            { id: "14", front: "partir", back: "to leave" },
            { id: "15", front: "le retard", back: "the delay" },
        ],
    },
    {
        id: "deck-4",
        name: "Work and Business",
        tag: "Business",
        level: "Intermediate",
        description: "Discuss professional life and the workplace.",
        cards: [
            { id: "16", front: "l'entreprise", back: "the company" },
            { id: "17", front: "le salaire", back: "the salary" },
            { id: "18", front: "embaucher", back: "to hire" },
            { id: "19", front: "la réunion", back: "the meeting" },
            { id: "20", front: "la tâche", back: "the task" },
        ],
    },
    {
        id: "deck-5",
        name: "Technology",
        tag: "Technology",
        level: "Intermediate",
        description: "Talk about digital tools and modern technology.",
        cards: [
            { id: "21", front: "le logiciel", back: "the software" },
            { id: "22", front: "le réseau", back: "the network" },
            { id: "23", front: "les données", back: "the data" },
            { id: "24", front: "télécharger", back: "to download" },
            { id: "25", front: "la recherche", back: "the search / research" },
        ],
    },
    {
        id: "deck-6",
        name: "Environment and Climate",
        tag: "Climate",
        level: "Intermediate",
        description: "Vocabulary for environmental issues and climate.",
        cards: [
            { id: "26", front: "l'environnement", back: "the environment" },
            { id: "27", front: "le réchauffement", back: "the warming" },
            { id: "28", front: "la ressource", back: "the resource" },
            { id: "29", front: "la pollution", back: "the pollution" },
            { id: "30", front: "durable", back: "sustainable" },
        ],
    },
    {
        id: "deck-7",
        name: "Politics and Society",
        tag: "Politics",
        level: "Advanced",
        description: "Understand public debate and political institutions.",
        cards: [
            { id: "31", front: "le gouvernement", back: "the government" },
            { id: "32", front: "la loi", back: "the law" },
            { id: "33", front: "le scrutin", back: "the election / ballot" },
            { id: "34", front: "revendiquer", back: "to demand / claim" },
            { id: "35", front: "l'enjeu", back: "the issue / stake" },
        ],
    },
    {
        id: "deck-8",
        name: "Arts and Culture",
        tag: "Culture",
        level: "Intermediate",
        description: "Discuss creative works, culture and the arts.",
        cards: [
            { id: "36", front: "l'œuvre", back: "the work" },
            { id: "37", front: "le patrimoine", back: "the heritage" },
            { id: "38", front: "l'exposition", back: "the exhibition" },
            { id: "39", front: "le peintre", back: "the painter" },
            { id: "40", front: "la scène", back: "the stage / scene" },
        ],
    },
    {
        id: "deck-9",
        name: "Health and Wellbeing",
        tag: "Health",
        level: "Beginner",
        description: "Describe health, symptoms and wellbeing.",
        cards: [
            { id: "41", front: "la santé", back: "health" },
            { id: "42", front: "le symptôme", back: "the symptom" },
            { id: "43", front: "se sentir", back: "to feel" },
            { id: "44", front: "le sommeil", back: "sleep" },
            { id: "45", front: "la douleur", back: "the pain" },
        ],
    },
    {
        id: "deck-10",
        name: "Science and Research",
        tag: "Science",
        level: "Advanced",
        description: "Explore scientific ideas and research vocabulary.",
        cards: [
            { id: "46", front: "l'hypothèse", back: "the hypothesis" },
            { id: "47", front: "la preuve", back: "the evidence / proof" },
            { id: "48", front: "la donnée", back: "the data point" },
            { id: "49", front: "mesurer", back: "to measure" },
            { id: "50", front: "l'expérience", back: "the experiment / experience" },
        ],
    },
    {
        id: "deck-11",
        name: "Family and Relationships",
        tag: "Relationships",
        level: "Beginner",
        description: "Talk about family, friends and relationships.",
        cards: [
            { id: "51", front: "le proche", back: "the relative / someone close" },
            { id: "52", front: "le lien", back: "the bond" },
            { id: "53", front: "s'entendre", back: "to get along" },
            { id: "54", front: "la confiance", back: "trust" },
            { id: "55", front: "soutenir", back: "to support" },
        ],
    },
    {
        id: "deck-12",
        name: "Education and Learning",
        tag: "Education",
        level: "Intermediate",
        description: "Discuss school, study and learning.",
        cards: [
            { id: "56", front: "l'apprentissage", back: "learning" },
            { id: "57", front: "la matière", back: "the subject" },
            { id: "58", front: "approfondir", back: "to deepen" },
            { id: "59", front: "la connaissance", back: "knowledge" },
            { id: "60", front: "réussir", back: "to succeed" },
        ],
    },
];
