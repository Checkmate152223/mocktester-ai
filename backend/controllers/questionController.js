const Question = require("../models/Question");

exports.addQuestion = async (req, res) => {

    try {

        const question = new Question(req.body);

        await question.save();

        res.status(201).json({
            message: "Question added successfully",
            question
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

exports.getQuestions = async (req, res) => {

    try {

        const { subject } = req.query;

        const questions = await Question.find({ subject });

        res.json(questions);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};