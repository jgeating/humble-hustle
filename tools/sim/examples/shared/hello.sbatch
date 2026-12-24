#!/bin/bash
#SBATCH --job-name=hello
#SBATCH --cpus-per-task=1
#SBATCH --mem=1G
#SBATCH --qos=low
#SBATCH --output=hello-%j.out
#SBATCH --comment="cat=test; queue check"
echo "job $SLURM_JOB_ID on $(hostname) as $USER"
echo "cores: $SLURM_CPUS_PER_TASK, memory: $SLURM_MEM_PER_NODE MB"
