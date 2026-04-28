// Get the entire HTML of the page
var htmlSource = document.documentElement.innerHTML;

// Regex to match src="[path ending in .js or .js?params]"
var regex = /src=["']([^"']+\.js[^"']*)["']/gi;

var matches = [];
var match;
while ((match = regex.exec(htmlSource)) !== null) {
    matches.push(match[1]);
}

// Print unique paths
var uniqueJsFiles = [...new Set(matches)];
console.log(uniqueJsFiles.join('\n'));
