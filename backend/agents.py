from groq import Groq
from config import GROQ_API_KEY, MODEL

client = Groq(api_key=GROQ_API_KEY)

def call_llm(prompt):
    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content



def research_agent(query):
    prompt = f"""
You are a Research Agent.

Your job:
- Understand the user query
- Identify intent (greeting, question, task, etc.)
- Extract useful information even if minimal
- If it's a simple greeting, return that clearly

Return structured output:
- Intent:
- Key Info:

Query: {query}
"""
    return call_llm(prompt)



def analyst_agent(query, research_data):
    prompt = f"""
You are an Analyst Agent.

Your job:
- Analyze the research data
- Break into clear insights
- Explain logically

Query: {query}

Research Data:
{research_data}
"""
    return call_llm(prompt)



def response_agent(query, analysis):
    prompt = f"""
You are a Response Agent.

Your job:
- Give final user-friendly answer
- Clear, structured, concise

Query: {query}

Analysis:
{analysis}
"""
    return call_llm(prompt)