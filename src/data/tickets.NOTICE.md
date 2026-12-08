# About `tickets.json`

The 2,000 support messages in `tickets.json` come from Bitext's public customer support dataset:
https://huggingface.co/datasets/bitext/Bitext-customer-support-llm-chatbot-training-dataset

The dataset is licensed under the Community Data License Agreement, Sharing, Version 1.0 (CDLA-Sharing 1.0):
https://cdla.dev/sharing-1-0/

This file is a changed copy, shared under the same licence:

- It holds 2,000 of the dataset's messages, not all of them.
- The message text is shortened.
- The category and the intent of each message are the dataset's own labels.
- Three columns were added by an LLM tagging run (Support Inbox X-ray): urgency, who should answer, and the intent the model picked. A fourth says whether that intent matches the dataset's label.

Column order, as read in `src/components/site/dots/data.ts`:
`[text, category index, true intent, tagged right (1/0), urgency 0-2, who answers 0-2, tagged intent]`
