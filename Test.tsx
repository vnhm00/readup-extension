import {ConvexReactClient, useAction} from "convex/react";
import {useState} from "react";
import {api} from "~convex/_generated/api";

function Test() {

    const [articleText, setArticleText] = useState("")

    const analyzeArticle = useAction(api.articles.analyze)

    async function handleAnalyzeArticle() {
        const result = await analyzeArticle({
            articleText: articleText
        })
        console.log(result)
    }

    return (
            <div style={{padding: 16}}>
                <h2> Readup Analyze Article</h2>

                <textarea
                    value={articleText}
                    onChange={(e) => setArticleText(e.target.value)}
                />

                <button type={"button"} onClick={handleAnalyzeArticle}>
                    Analyze Article
                </button>
            </div>
    )
}

export default Test;