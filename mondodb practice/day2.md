MongoDB Practice - Day 2



Topics Covered:

\- MongoDB Compass (GUI)

\- MongoDB Shell vs Driver

\- Collection Creation (Auto vs createCollection)

\- CRUD Operations

\- Filtering (Comparison + Logical Operators)

\- Projection

\- Sorting \& Limit

\- Array Operations ($addToSet, $pull)

\- Common Errors \& Fixes





1\. MongoDB Compass (GUI)



MongoDB Compass is a graphical interface used to interact with MongoDB.



Features:

\- View documents visually

\- Run queries without CLI

\- Filter, sort, update easily

\- Useful for debugging





2\. MongoDB Shell vs Driver



MongoDB Shell (mongosh):

\- Command line tool

\- Used for testing and manual queries



MongoDB Driver:

\- Used in backend applications (Node.js, Python, etc.)

\- Handles database operations programmatically



Difference:

Shell → Manual usage

Driver → Used in real applications





3\. Collection Creation



Auto Creation:

db.products.insertOne({ name: "Nike" })



Manual Creation:

db.createCollection("products")



Difference:

Auto → simple, no rules

createCollection → supports validation and advanced options





4\. Insert Operations



db.products.insertMany(\[

&#x20; { name: "Nike Air", price: 1200, category: "shoes", rating: 4.5, tags: \["sports","men"] },

&#x20; { name: "Adidas Run", price: 900, category: "shoes", rating: 3.8, tags: \["sports"] },

&#x20; { name: "Puma Street", price: 700, category: "casual", rating: 4.2, tags: \["casual"] }

])





5\. Finding Data



Basic:

db.products.find()



Condition:

db.products.find({ price: { $gt: 100 } })



Multiple Conditions:

db.products.find({ category: "shoes", price: { $gt: 800 } })





6\. Comparison Operators



$gt → greater than

$lt → less than

$gte → greater or equal

$lte → less or equal





7\. Logical Operators



OR:

db.products.find({

&#x20; $or: \[

&#x20;   { tags: "sports" },

&#x20;   { category: "casual" }

&#x20; ]

})





8\. Nested Query



db.products.find({ "details.color": "black" })





9\. Array Query



db.products.find({ tags: "sports" })





10\. Projection



db.products.find(

&#x20; { category: "shoes", price: { $gt: 800 } },

&#x20; { name: 1, price: 1, \_id: 0 }

)





11\. Sorting \& Limit



Sort:

db.products.find().sort({ price: -1 })



Limit:

db.products.find().limit(2)



Combined:

db.products.find({ tags: "sports" }).sort({ price: -1 }).limit(2)





12\. Update Operations



db.products.updateOne(

&#x20; { name: "Nike Air" },

&#x20; { $set: { price: 1000 } }

)





13\. Array Update



Add without duplicate:

db.products.updateMany(

&#x20; { rating: { $gt: 4 } },

&#x20; { $addToSet: { tags: "new" } }

)



Remove from array:

db.products.updateMany(

&#x20; { category: "shoes" },

&#x20; { $pull: { tags: "men" } }

)





14\. Delete Operations



db.products.deleteMany({ rating: { $lt: 4 } })





Common Mistakes:



\- Using '=' instead of ':' in queries

\- Case sensitivity (Shoes != shoes)

\- Wrong field name (tag vs tags)

\- Using $set instead of $addToSet for arrays

\- Syntax errors in chaining





Key Takeaways:



\- MongoDB is schema-less but needs proper query structure

\- Arrays are powerful and easy to query

\- Projection improves performance

\- Sorting + limit helps pagination

\- $addToSet prevents duplicates





Conclusion:



Today covered core MongoDB concepts needed for:

\- Backend development

\- Real-world applications

\- API building



**MongoDB Practice - Day 2 (Task Based)**



\--------------------------------------------------

TASK 1: Insert Documents

\--------------------------------------------------



Objective:

Insert multiple product documents into collection



Command:

db.products.insertMany(\[

&#x20; { name: "Nike Air", price: 1200, category: "shoes", rating: 4.5, tags: \["sports","men"] },

&#x20; { name: "Adidas Run", price: 900, category: "shoes", rating: 3.8, tags: \["sports"] },

&#x20; { name: "Puma Street", price: 700, category: "casual", rating: 4.2, tags: \["casual"] }

])



Outcome:

Documents successfully inserted into products collection





\--------------------------------------------------

TASK 2: Basic Find \& Filtering

\--------------------------------------------------



Objective:

Retrieve data using conditions



Commands:

db.products.find()

db.products.find({ price: { $gt: 100 } })

db.products.find({ category: "shoes", price: { $gt: 800 } })



Outcome:

Filtered documents based on conditions





\--------------------------------------------------

TASK 3: Projection

\--------------------------------------------------



Objective:

Display only required fields



Command:

db.products.find(

&#x20; { category: "shoes", price: { $gt: 800 } },

&#x20; { name: 1, price: 1, \_id: 0 }

)



Outcome:

Only selected fields displayed (name, price)





\--------------------------------------------------

TASK 4: Array Query

\--------------------------------------------------



Objective:

Find documents using array values



Command:

db.products.find({ tags: "sports" })



Outcome:

Documents containing "sports" in tags retrieved





\--------------------------------------------------

TASK 5: Sorting and Limit

\--------------------------------------------------



Objective:

Sort data and limit results



Command:

db.products.find({ tags: "sports" })

&#x20; .sort({ price: -1 })

&#x20; .limit(2)



Outcome:

Top 2 highest priced sports products displayed





\--------------------------------------------------

TASK 6: Logical Operator ($or)

\--------------------------------------------------



Objective:

Use OR condition in filtering



Command:

db.products.find({

&#x20; $or: \[

&#x20;   { tags: "sports" },

&#x20;   { category: "casual" }

&#x20; ]

})



Outcome:

Documents matching any condition retrieved





\--------------------------------------------------

TASK 7: Update Operations

\--------------------------------------------------



Objective:

Modify existing documents



Command:

db.products.updateOne(

&#x20; { name: "Nike Air" },

&#x20; { $set: { price: 1000 } }

)



Outcome:

Price updated successfully





\--------------------------------------------------

TASK 8: Array Update Operations

\--------------------------------------------------



Objective:

Modify array fields



Commands:



Add without duplicates:

db.products.updateMany(

&#x20; { rating: { $gt: 4 } },

&#x20; { $addToSet: { tags: "new" } }

)



Remove element:

db.products.updateMany(

&#x20; { category: "shoes" },

&#x20; { $pull: { tags: "men" } }

)



Outcome:

Tags updated correctly without duplicates





\--------------------------------------------------

TASK 9: Delete Operation

\--------------------------------------------------



Objective:

Delete documents based on condition



Command:

db.products.deleteMany({ rating: { $lt: 4 } })



Outcome:

Low-rated products removed





\--------------------------------------------------

COMMON ERRORS OBSERVED

\--------------------------------------------------



\- Used '=' instead of ':' in queries

\- Case mismatch ("Shoes" vs "shoes")

\- Wrong field name (tag vs tags)

\- Syntax errors in chaining (.sort inside find)

\- Used $set instead of $addToSet for arrays





\--------------------------------------------------

KEY LEARNINGS

\--------------------------------------------------



\- MongoDB uses JSON-like query structure

\- Arrays can be queried directly

\- Projection controls output fields

\- Sorting and limit help in pagination

\- $addToSet avoids duplicates in arrays





\--------------------------------------------------

CONCLUSION

\--------------------------------------------------



Practiced core MongoDB operations including:

CRUD, filtering, projection, sorting, arrays



Next Step:

Aggregation / Backend Integration





\--------------------------------------------------

GIT COMMANDS

\--------------------------------------------------



git add .

git commit -m "MongoDB Task Practice Day X"

git push

