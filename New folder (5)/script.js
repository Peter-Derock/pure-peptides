/* =========================================
   PURE PEPTIDES — MAIN JAVASCRIPT
   CHRISTMAS EDITION
========================================= */

const products = [
    {
        name: "Retatrutide",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS RETATRUTIDE?

Retatrutide (LY3437943) is an experimental compound developed by Eli Lilly. It is a triple-receptor agonist that activates GLP-1, GIP and glucagon receptors.

HOW DOES IT WORK?

• GLP-1: Involved in appetite regulation and blood glucose control.
• GIP: Plays a role in insulin secretion and metabolic regulation.
• Glucagon: Involved in energy metabolism.

RESEARCH AREAS

Retatrutide is being investigated for its potential effects on body weight, appetite regulation, blood glucose and metabolic health.

SUMMARY

Retatrutide is an investigational triple-receptor agonist. It remains under clinical investigation and is not approved for routine human use.`,
        additional: `RESEARCH STATUS

Clinical trials are investigating its safety and effectiveness.

IMPORTANT INFORMATION

Long-term safety and effectiveness are still being studied. This information is educational and is not medical advice.`
    },

    {
        name: "Tirzepatide",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS TIRZEPATIDE?

Tirzepatide is a medication that activates two hormone receptors: GLP-1 and GIP.

HOW DOES IT WORK?

• GLP-1 activation: Influences appetite regulation and blood glucose control.
• GIP activation: Supports glucose-dependent insulin secretion.
• Gastric emptying: Can slow the movement of food from the stomach.
• Appetite regulation: Influences hunger and feelings of fullness.

RESEARCH AND MEDICAL USE

Tirzepatide is used in approved medical settings for type 2 diabetes and, in certain markets and formulations, chronic weight management.

SUMMARY

Tirzepatide is a dual GIP and GLP-1 receptor agonist with established prescription medical uses.`,
        additional: `IMPORTANT INFORMATION

Tirzepatide is a prescription medication. It can cause side effects, including gastrointestinal symptoms, and requires appropriate medical assessment and supervision.

This page is for general educational information only.`
    },

    {
        name: "MOTS-c",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS MOTS-c?

MOTS-c is a naturally occurring peptide encoded by mitochondrial DNA.

It is studied as a signalling molecule involved in communication between mitochondria and other cellular systems.

HOW DOES IT WORK?

• AMPK signalling: Research suggests MOTS-c can influence a cellular energy-sensing pathway.
• Glucose metabolism: Investigated for its possible influence on how cells use glucose.
• Mitochondrial communication: Studied for its role in communication between mitochondria and cells.

RESEARCH AREAS

MOTS-c is being investigated for cellular energy regulation, glucose metabolism and metabolic health.

SUMMARY

MOTS-c is a mitochondrial-derived peptide with promising areas of preclinical research.`,
        additional: `RESEARCH STATUS

Much of the available evidence comes from laboratory and animal studies.

IMPORTANT INFORMATION

Human safety, effectiveness and appropriate medical use have not been established.`
    },

    {
        name: "GHK-Cu",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS GHK-Cu?

GHK-Cu, also known as Copper Tripeptide-1, is a naturally occurring copper-binding peptide made up of three amino acids.

RESEARCH AREAS

• Collagen: Investigated for its influence on collagen-related pathways.
• Skin research: Studied in connection with skin maintenance and repair.
• Tissue biology: Investigated for its possible role in tissue-repair processes.
• Hair research: Explored for possible effects on hair follicle biology.

SUMMARY

GHK-Cu is primarily researched for its relationship with skin health, collagen and tissue biology.`,
        additional: `IMPORTANT INFORMATION

GHK-Cu is used in some topical cosmetic products. Evidence for other forms of use is more limited.

Injectable use is not an established treatment.`
    },

    {
        name: "MT-2",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS MT-2?

Melanotan II (MT-2) is a synthetic peptide designed to mimic certain effects of alpha-melanocyte-stimulating hormone.

It interacts with melanocortin receptors involved in skin pigmentation and other biological processes.

RESEARCH AREAS

MT-2 has been investigated for pigmentation-related effects and other melanocortin activities.

SUMMARY

MT-2 is a synthetic melanocortin compound. It is not an approved cosmetic tanning treatment.`,
        additional: `IMPORTANT INFORMATION

Unregulated Melanotan II products may carry significant risks. Reported concerns include nausea, flushing and changes in skin moles.

It should not be treated as a safe alternative to approved sun protection.`
    },

    {
        name: "GLOW 70",
        category: "RESEARCH BLEND",
        description: `WHAT IS GLOW 70?

GLOW 70 is a name used for a combination of three research peptides.

A commonly advertised formulation contains:

• GHK-Cu — 50 mg
• BPC-157 — 10 mg
• TB-500 — 10 mg

RESEARCH AREAS

GHK-Cu: Studied in relation to collagen and skin biology.

BPC-157: An experimental peptide investigated in preclinical tissue-repair research.

TB-500: A compound associated with research into cellular movement and tissue biology.`,
        additional: `FORMULATION NOTE

Product compositions can vary between suppliers. The actual product label and supporting documentation should be checked.

IMPORTANT INFORMATION

The combined formulation has not been established as safe or effective in human clinical use.`
    },

    {
        name: "KLOW 80",
        category: "RESEARCH BLEND",
        description: `WHAT IS KLOW 80?

KLOW 80 is a name used for a combination of four research peptides.

A commonly advertised formulation contains:

• GHK-Cu — 50 mg
• BPC-157 — 10 mg
• TB-500 — 10 mg
• KPV — 10 mg

RESEARCH AREAS

GHK-Cu: Investigated for its relationship with collagen and skin biology.

BPC-157: Studied in preclinical research involving tissue biology.

TB-500: Associated with research into cellular movement.

KPV: Investigated for possible effects on inflammatory signalling.`,
        additional: `FORMULATION NOTE

The advertised composition should be verified against the actual supplier documentation.

IMPORTANT INFORMATION

The combined formulation has not been established as safe or effective in human clinical trials.`
    },

    {
        name: "Cagrilintide",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS CAGRILINTIDE?

Cagrilintide is a long-acting synthetic amylin analogue being developed for weight management.

RESEARCH AREAS

• Appetite regulation: Investigated for its influence on hunger signalling.
• Fullness: Studied for its potential to increase feelings of satisfaction after eating.
• Gastric emptying: Can influence the rate at which food leaves the stomach.

SUMMARY

Cagrilintide is an investigational long-acting amylin analogue.`,
        additional: `RESEARCH STATUS

Cagrilintide has been investigated in clinical trials, including combination research under the name CagriSema.

IMPORTANT INFORMATION

Its regulatory status and approved uses depend on the country and product.`
    },

    {
        name: "5-Amino-1MQ",
        category: "RESEARCH COMPOUND",
        description: `WHAT IS 5-AMINO-1MQ?

5-Amino-1MQ is a synthetic small-molecule compound.

Although it is sometimes listed alongside research peptides, it is not actually a peptide.

Its main research focus is the inhibition of an enzyme called NNMT.

RESEARCH AREAS

• NNMT inhibition: Investigated for its ability to inhibit the NNMT enzyme.
• NAD+ metabolism: May influence pathways involved in cellular NAD+ regulation.
• Fat metabolism: Animal research has explored possible effects on fat accumulation.

SUMMARY

5-Amino-1MQ is an experimental NNMT inhibitor being researched for its potential effects on metabolism.`,
        additional: `RESEARCH STATUS

Most available evidence is preclinical.

IMPORTANT INFORMATION

Human safety, effectiveness and potential weight-management benefits have not been established.`
    },

    {
        name: "KPV 10 mg",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS KPV?

KPV (Lysine-Proline-Valine) is a small peptide made up of three amino acids.

RESEARCH AREAS

• Inflammatory signalling: Investigated for its potential influence on inflammatory pathways.
• NF-kB activity: Laboratory research has examined its relationship with NF-kB signalling.
• Gut research: Studied in experimental models of intestinal inflammation.
• Skin research: Investigated for possible effects on inflammatory skin processes.

SUMMARY

KPV is a three-amino-acid peptide primarily researched for its potential relationship with inflammatory signalling.`,
        additional: `RESEARCH STATUS

Much of the available research is preclinical.

IMPORTANT INFORMATION

KPV is not an established or approved treatment for inflammatory conditions.`
    },

    {
        name: "ARA-290",
        category: "RESEARCH CATALOGUE",
        description: `WHAT IS ARA-290?

ARA-290, also known as cibinetide, is a synthetic 11-amino-acid peptide designed to mimic certain tissue-protective effects associated with erythropoietin.

RESEARCH AREAS

• Tissue-protective signalling: Designed to interact with the innate repair receptor.
• Nerve research: Investigated for possible effects on small nerve fibres.
• Inflammatory signalling: Studied for its potential influence on inflammation.
• Cellular protection: Research explores its effects on cells under metabolic stress.

SUMMARY

ARA-290 is an experimental peptide being studied for tissue-protective and nerve-related effects.`,
        additional: `RESEARCH STATUS

Clinical research has examined ARA-290, but further evidence is needed.

IMPORTANT INFORMATION

It is not an approved routine medication. Its safety and effectiveness require further study.`
    },

    {
        name: "LC216",
        category: "METABOLIC RESEARCH",
        description: `WHAT IS LC216?

LC216 is a name used by some suppliers for a metabolic or lipotropic blend.

It is not a peptide. The name may refer to a combination of nutrients associated with fatty-acid metabolism and cellular energy production.

POSSIBLE INGREDIENTS

Depending on the supplier, lipotropic formulations may contain:

• L-Carnitine
• Choline
• Inositol
• Methionine
• B vitamins

SUMMARY

LC216 is a supplier-specific product name. Its actual ingredients must be confirmed from its product documentation.`,
        additional: `FORMULATION NOTE

There is no universal LC216 formulation. Ingredients and quantities may differ between suppliers.

IMPORTANT INFORMATION

Do not assume that products carrying the same name have identical compositions or effects.`
    }
];


/* =========================================
   LOADER
========================================= */

function showWebsite() {

    const loader = document.getElementById("loader");
    const website = document.getElementById("website");

    if (loader) loader.classList.add("hide");

    if (website) website.classList.add("visible");

}

window.addEventListener("load", function () {

    setTimeout(showWebsite, 1800);

});


/* =========================================
   HOMEPAGE CATALOGUE
========================================= */

function renderCatalogue() {

    const grid = document.getElementById("catalogueGrid");

    if (!grid) return;

    grid.innerHTML = products.map(function (product, index) {

        const preview = product.description
            .replace(/\n/g, " ")
            .replace(/\s+/g, " ")
            .slice(0, 125);

        return `
            <a class="product-card"
               href="product.html?product=${index}">

                <span class="product-label">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>${preview}...</p>

                <span class="product-label">
                    VIEW PRODUCT INFORMATION ↗
                </span>

            </a>
        `;

    }).join("");

}


/* =========================================
   PRODUCT INFORMATION PAGE
========================================= */

function renderProductPage() {

    const nameElement = document.getElementById("productName");

    const descriptionElement =
        document.getElementById("productDescription");

    const additionalElement =
        document.getElementById("additionalInformation");

    if (!nameElement || !descriptionElement || !additionalElement) return;

    const parameters = new URLSearchParams(window.location.search);

    const productIndex = Number(parameters.get("product"));

    const product = products[productIndex];

    if (!product || !Number.isInteger(productIndex)) {

        nameElement.textContent = "Product Not Found";

        descriptionElement.textContent =
            "The requested product information could not be found.";

        additionalElement.textContent =
            "Please return to the catalogue and choose another product.";

        return;

    }

    document.title = product.name + " | Pure Peptides";

    nameElement.textContent = product.name;

    descriptionElement.textContent = product.description;

    additionalElement.textContent = product.additional;

}


/* =========================================
   SCROLL REVEAL
========================================= */

function revealSections() {

    const elements = document.querySelectorAll(
        ".product-card, .pen-card, .feature"
    );

    if (!("IntersectionObserver" in window)) {

        elements.forEach(function (element) {

            element.classList.add("active");

        });

        return;

    }

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach(function (element) {

        observer.observe(element);

    });

}


/* =========================================
   SMOOTH NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   FOOTER YEAR
========================================= */

document.querySelectorAll(".copyright").forEach(function (element) {

    element.textContent =
        "© " + new Date().getFullYear() +
        " Pure Peptides. All rights reserved.";

});


/* =========================================
   START WEBSITE
========================================= */

renderCatalogue();

renderProductPage();

revealSections();