<?php

namespace Database\Seeders;

use App\Models\InterviewQuestion;
use App\Models\InterviewAnswer;
use Illuminate\Database\Seeder;

class InterviewQuestionSeeder extends Seeder
{
    public function run(): void
    {
        // NLP Category (id: 1)
        $nlpQuestions = [
            // Beginner
            ['question' => 'What is Natural Language Processing?', 'category_id' => 1, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'What are the main tasks in NLP?', 'category_id' => 1, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'Explain tokenization', 'category_id' => 1, 'difficulty_level_id' => 1, 'subcategory' => 'Preprocessing'],
            // Intermediate
            ['question' => 'What is word embeddings and why are they important?', 'category_id' => 1, 'difficulty_level_id' => 2, 'subcategory' => 'Embeddings'],
            ['question' => 'Explain the difference between BERT and GPT', 'category_id' => 1, 'difficulty_level_id' => 2, 'subcategory' => 'Models'],
            ['question' => 'What is attention mechanism?', 'category_id' => 1, 'difficulty_level_id' => 2, 'subcategory' => 'Transformers'],
            // Advanced
            ['question' => 'How does the transformer architecture work?', 'category_id' => 1, 'difficulty_level_id' => 3, 'subcategory' => 'Transformers'],
            ['question' => 'Explain the differences between encoder and decoder architectures', 'category_id' => 1, 'difficulty_level_id' => 3, 'subcategory' => 'Architectures'],
            ['question' => 'What are the challenges in sequence-to-sequence models?', 'category_id' => 1, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
        ];

        // ML Category (id: 2)
        $mlQuestions = [
            // Beginner
            ['question' => 'What is supervised learning?', 'category_id' => 2, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'What is the difference between regression and classification?', 'category_id' => 2, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'What is cross-validation?', 'category_id' => 2, 'difficulty_level_id' => 1, 'subcategory' => 'Validation'],
            // Intermediate
            ['question' => 'Explain gradient descent', 'category_id' => 2, 'difficulty_level_id' => 2, 'subcategory' => 'Optimization'],
            ['question' => 'What is overfitting and how do you prevent it?', 'category_id' => 2, 'difficulty_level_id' => 2, 'subcategory' => 'Training'],
            ['question' => 'Explain feature scaling and its importance', 'category_id' => 2, 'difficulty_level_id' => 2, 'subcategory' => 'Preprocessing'],
            // Advanced
            ['question' => 'How does ensemble learning improve model performance?', 'category_id' => 2, 'difficulty_level_id' => 3, 'subcategory' => 'Ensemble'],
            ['question' => 'Explain the bias-variance tradeoff', 'category_id' => 2, 'difficulty_level_id' => 3, 'subcategory' => 'Theory'],
            ['question' => 'What is the difference between L1 and L2 regularization?', 'category_id' => 2, 'difficulty_level_id' => 3, 'subcategory' => 'Regularization'],
        ];

        // DL Category (id: 3)
        $dlQuestions = [
            // Beginner
            ['question' => 'What is a neural network?', 'category_id' => 3, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'What are activation functions?', 'category_id' => 3, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'Explain backpropagation', 'category_id' => 3, 'difficulty_level_id' => 1, 'subcategory' => 'Training'],
            // Intermediate
            ['question' => 'What is a CNN and how does it work?', 'category_id' => 3, 'difficulty_level_id' => 2, 'subcategory' => 'CNN'],
            ['question' => 'Explain RNNs and their applications', 'category_id' => 3, 'difficulty_level_id' => 2, 'subcategory' => 'RNN'],
            ['question' => 'What is batch normalization?', 'category_id' => 3, 'difficulty_level_id' => 2, 'subcategory' => 'Techniques'],
            // Advanced
            ['question' => 'How does LSTM solve the vanishing gradient problem?', 'category_id' => 3, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
            ['question' => 'Explain the working of attention mechanisms in deep learning', 'category_id' => 3, 'difficulty_level_id' => 3, 'subcategory' => 'Mechanisms'],
            ['question' => 'What are GANs and how do they work?', 'category_id' => 3, 'difficulty_level_id' => 3, 'subcategory' => 'GANs'],
        ];

        // CV Category (id: 4)
        $cvQuestions = [
            // Beginner
            ['question' => 'What is Computer Vision?', 'category_id' => 4, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'Explain image classification', 'category_id' => 4, 'difficulty_level_id' => 1, 'subcategory' => 'Tasks'],
            ['question' => 'What is edge detection?', 'category_id' => 4, 'difficulty_level_id' => 1, 'subcategory' => 'Processing'],
            // Intermediate
            ['question' => 'Explain object detection and its applications', 'category_id' => 4, 'difficulty_level_id' => 2, 'subcategory' => 'Detection'],
            ['question' => 'What is semantic segmentation?', 'category_id' => 4, 'difficulty_level_id' => 2, 'subcategory' => 'Segmentation'],
            ['question' => 'Explain the YOLO architecture', 'category_id' => 4, 'difficulty_level_id' => 2, 'subcategory' => 'Models'],
            // Advanced
            ['question' => 'How does face recognition work?', 'category_id' => 4, 'difficulty_level_id' => 3, 'subcategory' => 'Recognition'],
            ['question' => 'Explain instance segmentation and Mask R-CNN', 'category_id' => 4, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
            ['question' => 'What are the challenges in 3D computer vision?', 'category_id' => 4, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
        ];

        // GenAI Category (id: 5)
        $genaiQuestions = [
            // Beginner
            ['question' => 'What is Generative AI?', 'category_id' => 5, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'Explain the difference between discriminative and generative models', 'category_id' => 5, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'What is prompt engineering?', 'category_id' => 5, 'difficulty_level_id' => 1, 'subcategory' => 'Techniques'],
            // Intermediate
            ['question' => 'How do diffusion models work?', 'category_id' => 5, 'difficulty_level_id' => 2, 'subcategory' => 'Diffusion'],
            ['question' => 'Explain VAEs and their applications', 'category_id' => 5, 'difficulty_level_id' => 2, 'subcategory' => 'Models'],
            ['question' => 'What is fine-tuning in generative models?', 'category_id' => 5, 'difficulty_level_id' => 2, 'subcategory' => 'Training'],
            // Advanced
            ['question' => 'How does RLHF improve model alignment?', 'category_id' => 5, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
            ['question' => 'Explain the training process of GPT models', 'category_id' => 5, 'difficulty_level_id' => 3, 'subcategory' => 'Models'],
            ['question' => 'What are the ethical considerations in generative AI?', 'category_id' => 5, 'difficulty_level_id' => 3, 'subcategory' => 'Ethics'],
        ];

        // LLM Category (id: 6)
        $llmQuestions = [
            // Beginner
            ['question' => 'What is a Large Language Model?', 'category_id' => 6, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'How are LLMs trained?', 'category_id' => 6, 'difficulty_level_id' => 1, 'subcategory' => 'Training'],
            ['question' => 'What is the scaling law in LLMs?', 'category_id' => 6, 'difficulty_level_id' => 1, 'subcategory' => 'Concepts'],
            // Intermediate
            ['question' => 'Explain in-context learning', 'category_id' => 6, 'difficulty_level_id' => 2, 'subcategory' => 'Learning'],
            ['question' => 'What is chain-of-thought prompting?', 'category_id' => 6, 'difficulty_level_id' => 2, 'subcategory' => 'Techniques'],
            ['question' => 'How does quantization reduce model size?', 'category_id' => 6, 'difficulty_level_id' => 2, 'subcategory' => 'Optimization'],
            // Advanced
            ['question' => 'Explain the differences between decoder-only and encoder-decoder architectures', 'category_id' => 6, 'difficulty_level_id' => 3, 'subcategory' => 'Architecture'],
            ['question' => 'What are the limitations of current LLMs?', 'category_id' => 6, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
            ['question' => 'How do you optimize LLMs for inference?', 'category_id' => 6, 'difficulty_level_id' => 3, 'subcategory' => 'Deployment'],
        ];

        // RAG Category (id: 7)
        $ragQuestions = [
            // Beginner
            ['question' => 'What is Retrieval-Augmented Generation?', 'category_id' => 7, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'Why is RAG useful for LLMs?', 'category_id' => 7, 'difficulty_level_id' => 1, 'subcategory' => 'Applications'],
            ['question' => 'Explain the retrieval component in RAG', 'category_id' => 7, 'difficulty_level_id' => 1, 'subcategory' => 'Components'],
            // Intermediate
            ['question' => 'What are embedding models used in RAG?', 'category_id' => 7, 'difficulty_level_id' => 2, 'subcategory' => 'Embeddings'],
            ['question' => 'How do vector databases work in RAG?', 'category_id' => 7, 'difficulty_level_id' => 2, 'subcategory' => 'Databases'],
            ['question' => 'Explain the difference between dense and sparse retrieval', 'category_id' => 7, 'difficulty_level_id' => 2, 'subcategory' => 'Retrieval'],
            // Advanced
            ['question' => 'How do you evaluate RAG systems?', 'category_id' => 7, 'difficulty_level_id' => 3, 'subcategory' => 'Evaluation'],
            ['question' => 'What are the challenges in scaling RAG systems?', 'category_id' => 7, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
            ['question' => 'Explain hybrid RAG approaches combining multiple retrieval methods', 'category_id' => 7, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
        ];

        // FaaS Category (id: 8)
        $faasQuestions = [
            // Beginner
            ['question' => 'What is Function as a Service?', 'category_id' => 8, 'difficulty_level_id' => 1, 'subcategory' => 'Basics'],
            ['question' => 'Explain the benefits of serverless computing', 'category_id' => 8, 'difficulty_level_id' => 1, 'subcategory' => 'Benefits'],
            ['question' => 'What are AWS Lambda functions?', 'category_id' => 8, 'difficulty_level_id' => 1, 'subcategory' => 'AWS'],
            // Intermediate
            ['question' => 'How does cold start affect FaaS performance?', 'category_id' => 8, 'difficulty_level_id' => 2, 'subcategory' => 'Performance'],
            ['question' => 'Explain event-driven architecture in FaaS', 'category_id' => 8, 'difficulty_level_id' => 2, 'subcategory' => 'Architecture'],
            ['question' => 'What is the difference between FaaS and PaaS?', 'category_id' => 8, 'difficulty_level_id' => 2, 'subcategory' => 'Comparison'],
            // Advanced
            ['question' => 'How do you handle state in serverless functions?', 'category_id' => 8, 'difficulty_level_id' => 3, 'subcategory' => 'Advanced'],
            ['question' => 'Explain distributed tracing in serverless systems', 'category_id' => 8, 'difficulty_level_id' => 3, 'subcategory' => 'Monitoring'],
            ['question' => 'What are the cost optimization strategies for FaaS?', 'category_id' => 8, 'difficulty_level_id' => 3, 'subcategory' => 'Optimization'],
        ];

        $allQuestions = array_merge($nlpQuestions, $mlQuestions, $dlQuestions, $cvQuestions, $genaiQuestions, $llmQuestions, $ragQuestions, $faasQuestions);

        foreach ($allQuestions as $question) {
            $q = InterviewQuestion::create($question);
            
            // Add a default answer for each question
            InterviewAnswer::create([
                'interview_question_id' => $q->id,
                'answer' => 'This is a sample answer for: ' . $question['question'],
            ]);
        }
    }
}
