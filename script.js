const cars = ["toyota", "honda", "mazda", "mitsubishi", "tesla", "lexus"];

    console.log("First item:", cars[0]);
    console.log("Last item:", cars[cars.length - 1]);

    cars.push("mercedes-benz");
    console.log("Added item:", cars[cars.length - 1]);

    console.log("All items:");
    for (let i = 0; i < cars.length; i++) {
      console.log(cars[i]);
    }