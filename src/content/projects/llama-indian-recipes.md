---
title: 'Llama-3.2-3B-Indian-Recipes: a fine-tuned recipe model'
description: A LoRA adapter on Llama-3.2-3B-Instruct that turns a dish name into a structured Indian recipe.
publishDate: 'Oct 09 2026'
isFeatured: true
order: 4
---

![Diagram: 6,871 Indian recipes are used to fine-tune Llama 3.2 3B with LoRA; the model turns a dish name into a structured recipe](/diagrams/recipe-model.svg)

**Problem.** General-purpose language models handle regional Indian dishes unevenly. I wanted to see how far a small model could be pushed with targeted fine-tuning, and to learn the full fine-tuning workflow end to end.

**Method.** I trained a LoRA adapter on `Llama-3.2-3B-Instruct` with Unsloth, using 6,871 traditional and regional Indian recipes from the `nf-analyst/indian_recipe` dataset.

**Result.** Given a dish name, the model generates a structured recipe with ingredients, cooking times, diet tags and step-by-step instructions. It is my first fine-tuned model and is published openly.

[View the model on Hugging Face](https://huggingface.co/AdarshT/Llama-3.2-3B-Indian-Recipes)

**Tools:** PyTorch, Hugging Face Transformers, PEFT / LoRA, Unsloth, bitsandbytes.
