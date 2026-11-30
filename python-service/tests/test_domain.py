import pytest
from app.domain import run_tool, run_analytics


def test_riderfleet_primary_tool():
    result = run_tool("cod_reconciliation", {"expectedCash":18500,"collectedCash":17200,"expenses":600,"assignedDeliveries":40,"deliveredCount":36})
    assert isinstance(result, dict)
    assert result


def test_unknown_tool_is_rejected():
    with pytest.raises(ValueError):
        run_tool("unknown-tool", {})


def test_unknown_analytics_is_rejected():
    with pytest.raises(ValueError):
        run_analytics("unknown-action", {})


def test_project_analytics():
    result = run_analytics("route-order", {"stops":[{"id":"A","name":"Depot","lat":31.52,"lng":74.35},{"id":"B","name":"Stop B","lat":31.53,"lng":74.36},{"id":"C","name":"Stop C","lat":31.50,"lng":74.34}]})
    assert len(result["orderedStops"]) == 3
