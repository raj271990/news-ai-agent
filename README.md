# NEWS AI Agent

This is a sample implementation of an ai agent which can provide some top news headlines across countries, categories with support for multiple languages.

## Tech Stack

- Vercel AI SDK [using generateText]
- Typescript

## Installation

- Node is required to be installed locally.
- Clone this repository in local.
- Run 'npm install' in root dir.
- copy the contents of .env.example file in a .env file
  - cp .env.example .env
- register on [google-ai-studio](https://aistudio.google.com/) , create API key and set the key in .env file.
- register on [gnews](https://docs.gnews.io/) , create API key and set the key in .env file.

## Usage

- There is a test.ts file in src directory. Pass your prompt in the newsAgent function.

- Few example prompts:
  - what are top 10 news headlines for india.
  - give me top news headlines around technology in usa.
  - find 5 top news headlines across sports in Japan in japanese language.

- Run 'npx tsx src/test.ts' in root dir and wait few seconds for news results.