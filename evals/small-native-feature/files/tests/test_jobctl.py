import jobctl


def test_list(capsys):
    jobctl.main(["list"])
    assert "daily-report" in capsys.readouterr().out
