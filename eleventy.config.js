/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
export default (eleventyConfig) => {
  eleventyConfig.addCollection("posts", function (collectionApi) {
		return collectionApi.getFilteredByGlob("**/*.md");
	});
}

export const config = {
  dir: {
    input: "src",
    output: "dist",
    layouts: "_layouts",
    include: "_includes",
    data: "_data",
  },
};