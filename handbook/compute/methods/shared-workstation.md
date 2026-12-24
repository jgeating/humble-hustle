---
owner: workstation
status: draft
last_reviewed: 2026-12-23
sources:
  - job-queue, container and package-install checks on the machine, 2026-11-27 to 2026-12-23
---

# Using the shared workstation

**Use it when:** the owner has invited you to run jobs on the simulation workstation.
**Result you get:** a login, your own software, and jobs running in the queue.

`p620` is the name your set-up gives the machine, and `YOU` is your login.

| | |
|---|---|
| CPU | Threadripper PRO 3975WX: **30 cores for jobs**, 2 kept for logins |
| Memory | 128 GB, **about 107 GB for jobs** |
| GPU | RTX 3090, 24 GB, one job at a time |
| Disk | 1 TB shared by everyone. **No backups:** copy results home |
| System | Ubuntu 26.04, Slurm 25.11, Apptainer 1.4 |

## Steps

### 1. Get in (once)

Enter your code at [humblehustle.dev/p620](https://humblehustle.dev/p620/) and paste the prompt it makes into your AI assistant,
or follow the steps by hand on that page. After that, `ssh p620` gets you in, and `README.md` in your home folder has the
rules. For the live dashboard, keep `ssh -N -L 8090:localhost:8090 p620` running and open `http://localhost:8090`.

### 2. Run a job

Everything that computes goes through the queue. The login shell is for editing, copying and installing.

```bash
#!/bin/bash
#SBATCH --job-name=myjob
#SBATCH --cpus-per-task=4        # whole cores
#SBATCH --mem=16G                # over this, the job is killed
#SBATCH --qos=medium             # medium (default) or low
#SBATCH --output=slurm-%j.out
#SBATCH --comment="agent=YOU; cat=ml; one line on what this is"
##SBATCH --gres=gpu:1            # remove one # to get the GPU; without it the job cannot see the card
python3 run.py
```

`sbatch job.sh` sends it. For a live shell: `srun -c 4 --mem=16G --gres=gpu:1 --pty bash` (exit it when you are done:
it holds the GPU until then). Two ready examples are in [`tools/sim/examples/shared/`](../../../tools/sim/examples/shared/).

- **Priority:** use `medium` normally and `low` for work that can wait. The owner's urgent jobs may go first.
- A running job is never stopped, and there is no time limit. Split long work or save checkpoints.
- Ask for what the code uses. Booked memory that sits unused still blocks everyone else.

### 3. Install software, once for everyone

Look before you install. Most of what you need is probably here, and what you add can be used by the others too.

```bash
sim-env list                       # shared environments, who made them, what they add
sim-env find torch                 # is this package here already?
sim-env new walking --on ml "gait learning"      # your own layer on top of the PyTorch + MuJoCo image
sim-env add walking stable-baselines3            # fetches only what the base lacks
sim-env run walking -- python3 train.py          # use it, inside a job
```

- **Your layer stays small.** It reads everything else from its base. Example: stable-baselines3 on `ml` added 2 MB and
  used the PyTorch already there.
- **Bases:** `ml` (GPU PyTorch, MuJoCo), `calculix`, the finite-element and CAD one (`sim-env list` shows its name), any
  other environment in the list, or `python3.12` for a clean start.
- **Yours is safe.** Others can run it or build on it; only you can change it. Need theirs with one thing different? Build
  a new one on top.
- If you ask for a different version of something the base has, your layer stores its own copy. Avoid that when you can.
- Running someone's environment runs their code under your login. Use ones from people you trust.

| You need | Do this |
|---|---|
| An Ubuntu package | `sudo sim-install <package>`: installed for everyone. Find names with `apt-cache search <word>` |
| A program that ships as a container | `sim-exec --list` first, then `apptainer pull docker://...`. Tell the owner if others would want it |

`sim-install` stops if a package would change the GPU driver, the kernel, the queue or remote access. Ask the owner then.
If you were given full `sudo`, use `sim-install` anyway: its checks keep everyone's jobs running.

### 4. Isaac Sim

It needs no admin rights. Pip finds a build for this system (6.3.0, checked 2026-12-23), but nobody has run it here yet,
and NVIDIA's reference system is Ubuntu 24.04, so expect some debugging. Check NVIDIA's
[install page](https://isaac-sim.github.io/IsaacLab/main/source/setup/installation/pip_installation.html) first.

```bash
sim-env new isaac --on python3.12 "Isaac Sim"
sim-env add isaac "isaacsim[all,extscache]" --extra-index-url https://pypi.nvidia.com
```

Run it headless, in a job with `--gres=gpu:1`. The first start asks you to accept NVIDIA's licence. Put later tools on top
(`sim-env new my-robot --on isaac "..."`), so this large download happens once.

### 5. Copy files

`rsync -av ./case/ p620:case/` sends a folder. Swap the two paths to bring results home.

## Check it worked

`sbatch hello.sbatch` from the examples prints your cores and memory. Then `squeue` shows the queue,
`sacct -X -u $USER` your history, `scancel <id>` stops a job, and the dashboard shows how much of your booking you used.

## Known limits

- One GPU, so GPU jobs run one after another.
- Your programs are kept away from the owner's other devices by default. With full `sudo` you could change that: please don't.
  The internet is open.
- Other people with a login can see job names and the comment line.

## Prompt for your AI assistant

```text
Help me run compute jobs on a shared Linux workstation. Read this guide first:
https://github.com/jgeating/humble-hustle/blob/main/handbook/compute/methods/shared-workstation.md
My login: YOU. I get in with: ssh p620
Rules: all computing goes through Slurm (sbatch or srun), never in the login shell. Use --qos=medium or low. Ask only for
the cores and memory the code uses. Use --gres=gpu:1 only for GPU work, and end interactive GPU sessions when finished.
Never install what is already there: check "sim-env list" and "sim-env find <package>" first, then add to a small sim-env
layer on an existing base. Ubuntu packages: "sudo sim-install <package>". There are no backups, so copy results home.
```
