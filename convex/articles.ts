import {action} from "./_generated/server";
import {v} from "convex/values";

export const analyze = action({
    args: {
        articleText: v.string(),
    },
    handler: async (_ctx, args) => {
        console.log("Analyzing article");
        const words = args.articleText.trim().split(/\s+/).filter(Boolean)
        const analyzedArticle = {
            articleLanguage: "English",
            wordCount: words.length,
            articleTexts: {
                original: args.articleText,
                adjusted: {
                    easier1: args.articleText,
                    easier2: args.articleText,
                    easier3: args.articleText
                }
            }
        }

        console.log(analyzedArticle);
        return analyzedArticle;
    }
})
