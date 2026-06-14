const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(cors());
app.use(express.json());

const FORMS_FILE = path.join(__dirname, "data", "forms.json");
const RESPONSES_FILE = path.join(__dirname, "data", "responses.json");

function readData(filePath) {
    try {
        const data = fs.readFileSync(filePath, "utf8");

        if (!data.trim()) return [];

        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

function writeData(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

app.get("/api/forms", (req, res) => {
    const forms = readData(FORMS_FILE);

    res.status(200).json(forms);
});

app.get("/api/forms/:id", (req, res) => {
    const forms = readData(FORMS_FILE);

    const form = forms.find(
        (f) => f.id === req.params.id
    );

    if (!form) {
        return res.status(404).json({
            message: "Form not found",
        });
    }

    res.status(200).json(form);
});

app.post("/api/forms", (req, res) => {
    const { title, fields } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Title is required",
        });
    }

    const forms = readData(FORMS_FILE);

    const newForm = {
        id: uuidv4(),
        title,
        fields: fields || [],
        createdAt: new Date().toISOString(),
    };

    forms.push(newForm);

    writeData(FORMS_FILE, forms);

    res.status(201).json(newForm);
});

app.put("/api/forms/:id", (req, res) => {
    const { title, fields } = req.body;

    const forms = readData(FORMS_FILE);

    const index = forms.findIndex(
        (f) => f.id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Form not found",
        });
    }

    forms[index] = {
        ...forms[index],
        title,
        fields,
        updatedAt: new Date().toISOString(),
    };

    writeData(FORMS_FILE, forms);

    res.status(200).json(forms[index]);
});

app.delete("/api/forms/:id", (req, res) => {
    const forms = readData(FORMS_FILE);

    const filteredForms = forms.filter(
        (f) => f.id !== req.params.id
    );

    if (forms.length === filteredForms.length) {
        return res.status(404).json({
            message: "Form not found",
        });
    }

    writeData(FORMS_FILE, filteredForms);

    res.status(200).json({
        message: "Form deleted successfully",
    });
});

app.post("/api/forms/:id/responses", (req, res) => {
    const forms = readData(FORMS_FILE);

    const form = forms.find(
        (f) => f.id === req.params.id
    );

    if (!form) {
        return res.status(404).json({
            message: "Form not found",
        });
    }

    const responses = readData(RESPONSES_FILE);

    const newResponse = {
        id: uuidv4(),
        formId: req.params.id,
        answers: req.body.answers || {},
        submittedAt: new Date().toISOString(),
    };

    responses.push(newResponse);

    writeData(RESPONSES_FILE, responses);

    res.status(201).json({
        message: "Response submitted successfully",
        response: newResponse,
    });
});

app.get("/api/forms/:id/responses", (req, res) => {
    const responses = readData(RESPONSES_FILE);

    const formResponses = responses.filter(
        (response) =>
            response.formId === req.params.id
    );

    res.status(200).json(formResponses);
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(
        `Server running on http://localhost:${PORT}`
    );
});
