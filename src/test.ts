import { newsAgent } from "./index.js";

newsAgent("what are top 10 news headlines for Canada in tech")
    .then(result => {
        console.log(result.text);
        //console.log(JSON.stringify(result.toolResults, null, 2));
        //console.log(JSON.stringify(result.steps), null, 2);
    })
    .catch(console.error);