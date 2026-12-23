"""jobctl - inspect scheduled jobs."""
import argparse
import tomllib


def load_jobs(path):
    with open(path, "rb") as f:
        return tomllib.load(f)["job"]


def cmd_list(args):
    for job in load_jobs(args.file):
        print(f"{job['name']}\t{job['cron']}\t{job['tz']}")


def main(argv=None):
    p = argparse.ArgumentParser(prog="jobctl")
    p.add_argument("--file", default="jobs.toml")
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list").set_defaults(fn=cmd_list)
    args = p.parse_args(argv)
    args.fn(args)


if __name__ == "__main__":
    main()
