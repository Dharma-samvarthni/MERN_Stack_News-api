import React, { useState , useEffect } from 'react'
import NewsItems from './NewsItems';


const News = ({category}) => {
   //Create a state to store the news articles
   const [articles,setArticles]= useState([]);

   //UseEffect runs when the category changes
   useEffect(() =>{
         //Fetch A
         fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=9ab974ad781942e0bf801507e0ae2033`)
         .then(res => res.json())
         .then(data => {
            setArticles(data.articles || []);
         });
   },[category]);

  return (
    <div><p>{category}News</p>
        <div style={{display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "15px"
        }}>
            {/* Looping through Articles */}
            {articles.map((news,index)=>(
              <NewsItems 
              key={index}
              title={news.title}
              description={news.description}
              image={news.urlToImage}
              url={news.url}
              />
            ))}

        </div>
    </div>
  )
}

export default News