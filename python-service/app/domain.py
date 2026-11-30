from typing import Any
from math import radians,sin,cos,asin,sqrt

def _n(d,k):
    try:v=float(d[k])
    except (KeyError,TypeError,ValueError):raise ValueError(f"{k} must be a valid number.")
    if v<0:raise ValueError(f"{k} cannot be negative.")
    return v

def run_tool(tool:str,data:dict[str,Any])->dict[str,Any]:
    if tool!="cod_reconciliation":raise ValueError("Unknown tool.")
    expected=_n(data,"expectedCash"); collected=_n(data,"collectedCash"); expenses=_n(data,"expenses"); assigned=int(_n(data,"assignedDeliveries")); delivered=int(_n(data,"deliveredCount"))
    if delivered>assigned:raise ValueError("Delivered count cannot exceed assigned deliveries.")
    variance=round(collected-expected,2)
    return {"expectedCash":expected,"collectedCash":collected,"cashVariance":variance,"shortfall":max(0,round(expected-collected,2)),"netRiderRemittance":round(collected-expenses,2),"deliveryCompletionPct":round(delivered/assigned*100,1) if assigned else 0,"reconciliationStatus":"Balanced" if variance==0 else "Investigate variance"}

def _distance(a,b):
    r=6371.0; lat1,lon1=map(radians,(float(a["lat"]),float(a["lng"]))); lat2,lon2=map(radians,(float(b["lat"]),float(b["lng"])))
    dlat=lat2-lat1; dlon=lon2-lon1; h=sin(dlat/2)**2+cos(lat1)*cos(lat2)*sin(dlon/2)**2
    return 2*r*asin(sqrt(min(1,h)))
def run_analytics(action:str,data:dict[str,Any])->dict[str,Any]:
    if action!="route-order":raise ValueError("Unknown analytics action.")
    stops=data.get("stops") or []
    if len(stops)<2:raise ValueError("At least two stops are required.")
    for s in stops:
        lat=float(s["lat"]); lng=float(s["lng"])
        if not -90<=lat<=90 or not -180<=lng<=180:raise ValueError("Invalid latitude or longitude.")
    remaining=list(stops[1:]); ordered=[stops[0]]; total=0.0
    while remaining:
        nxt=min(remaining,key=lambda s:_distance(ordered[-1],s)); total+=_distance(ordered[-1],nxt); ordered.append(nxt); remaining.remove(nxt)
    return {"orderedStops":[{"id":s.get("id"),"name":s.get("name")} for s in ordered],"straightLineDistanceKm":round(total,2),"note":"Nearest-neighbour ordering uses straight-line distance only; it is not road navigation or a guaranteed optimal route."}
