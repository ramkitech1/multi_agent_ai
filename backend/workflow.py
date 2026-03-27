from agents import research_agent, analyst_agent, response_agent

def run_multi_agent(query):
    research = research_agent(query)
    analysis = analyst_agent(query, research)
    final = response_agent(query, analysis)

    return {
        "research": research,
        "analysis": analysis,
        "final": final
    }