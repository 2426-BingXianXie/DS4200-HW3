const socialMediaAvg = d3.csv("SocialMediaAvg.csv");

socialMediaAvg.then(function(data) {
    data.forEach(function(d) {
        d.AvgLikes = +d.AvgLikes;
    });

    // Define the dimensions and margins for the SVG
    const margin = {top: 20, right: 30, bottom: 60, left: 60};
    const width = 700 - margin.left - margin.right;
    const height = 500 - margin.top - margin.bottom;

    // Create the SVG container
    const svg = d3.select("#barplot")
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Add background rectangle
    svg.append("rect")
        .attr("x", -margin.left)
        .attr("y", -margin.top)
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .attr("fill", "#fff5ee");  

    // Define four scales
    // x0 scale divides the x-axis into sections for each platform
    const x0 = d3.scaleBand()
        .domain([...new Set(data.map(d => d.Platform))])
        .range([0, width])
        .padding(0.2);

    // x1 scale subdivides each platform section into bars for each post type
    const x1 = d3.scaleBand()
        .domain([...new Set(data.map(d => d.PostType))])
        .range([0, x0.bandwidth()])
        .padding(0.05);

    // y scale maps average likes to vertical position
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.AvgLikes) * 1.3])
        .range([height, 0]);

    // Color scale assigns colors to post types
    const color = d3.scaleOrdinal()
        .domain([...new Set(data.map(d => d.PostType))])
        .range(["#1f77b4", "#ff7f0e", "#2ca02c"]);

    // Add x-axis (x0)
    svg.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x0));

    // Add y-axis
    svg.append("g")
        .call(d3.axisLeft(y));

    // Add x-axis label
    svg.append("text")
        .attr("class", "axis-label")
        .attr("text-anchor", "middle")
        .attr("x", width / 2)
        .attr("y", height + 40)
        .text("Platform");

    // Add y-axis label
    svg.append("text")
        .attr("class", "axis-label")
        .attr("text-anchor", "middle")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", -40)
        .text("Average Number of Likes");

    // Group data by platform
    const groupedData = d3.group(data, d => d.Platform);

    // Draw bars for each platform and post type
    groupedData.forEach((platformData, platform) => {
        const barGroup = svg.append("g")
            .attr("transform", `translate(${x0(platform)},0)`);

        platformData.forEach(d => {
            barGroup.append("rect")
                .attr("x", x1(d.PostType))
                .attr("y", y(d.AvgLikes))
                .attr("width", x1.bandwidth())
                .attr("height", height - y(d.AvgLikes))
                .attr("fill", color(d.PostType));
        });
    });

    // Add the legend
    const legend = svg.append("g")
        .attr("transform", `translate(${width - 150}, ${margin.top})`);

    const types = [...new Set(data.map(d => d.PostType))];
    
    types.forEach((type, i) => {
        // Add colored rectangle for legend
        legend.append("rect")
            .attr("x", 0)
            .attr("y", i * 20)
            .attr("width", 15)
            .attr("height", 15)
            .attr("fill", color(type));

        // Add text label for legend
        legend.append("text")
            .attr("x", 20)
            .attr("y", i * 20 + 12)
            .text(type)
            .attr("alignment-baseline", "middle");
    });
});