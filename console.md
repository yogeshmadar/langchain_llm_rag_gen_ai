{
    "lc": 1,
    "type": "constructor",
    "id": [
        "langchain_core",
        "runnables",
        "RunnableSequence"
    ],
    "kwargs": {
        "first": {
            "lc": 1,
            "type": "constructor",
            "id": [
                "langchain_core",
                "prompts",
                "prompt",
                "PromptTemplate"
            ],
            "kwargs": {
                "input_variables": [
                    "productDesc"
                ],
                "template_format": "f-string",
                "template": "Generate a promotional tweek for a product, from this product description: {productDesc}"
            }
        },
        "last": {
            "lc": 1,
            "type": "constructor",
            "id": [
                "langchain",
                "chat_models",
                "openai",
                "_ChatOpenAI"
            ],
            "kwargs": {}
        }
    }
}

//////////////////////////////

{
    "lc": 1,
    "type": "constructor",
    "id": [
        "langchain_core",
        "prompt_values",
        "StringPromptValue"
    ],
    "kwargs": {
        "value": "Given a sentence, add punctuation where needed.\n    sentence: i dont liked mondays\n    sentence with punctuation:\n    "
    }
}

{
    "original_input": {
        "sentence": "i did dont liked mondays",
        "language": "french"
    },
    "punctuated_sentence": "I didn't like Mondays."
}

{
    "language": "french",
    "grammatically_correct_sentence": "I do not like Mondays."
}


//////////////////////

{
    "original_input": {
        "question": "There are some commands I wanted to learn. by the way What a 'which echo' command does? as it always confuse me:("
    },
    "question": "What does the 'which echo' command do, as it always confuses me?"
}