function analyzeWaste(){

    let item =
    document.getElementById("wasteInput")
    .value.toLowerCase();

    let result = "";

    if(item.includes("bottle")){
        result = `
        <h3>Result</h3>
        Category: Recyclable Waste <br>
        Dispose In: Recycling Bin <br>
        Tip: Clean before recycling.
        `;
    }

    else if(item.includes("banana")){
        result = `
        <h3>Result</h3>
        Category: Organic Waste <br>
        Dispose In: Compost Bin <br>
        Tip: Can be converted into fertilizer.
        `;
    }

    else if(item.includes("battery")){
        result = `
        <h3>Result</h3>
        Category: Hazardous Waste <br>
        Dispose In: E-Waste Center <br>
        Tip: Prevents toxic pollution.
        `;
    }

    else{
        result = `
        <h3>Result</h3>
        Item not found.
        AI would normally use IBM Granite +
        RAG knowledge base to classify this.
        `;
    }

    document.getElementById("result").innerHTML =
    result;
}