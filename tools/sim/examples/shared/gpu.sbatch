#!/bin/bash
#SBATCH --job-name=gpu-check
#SBATCH --cpus-per-task=1
#SBATCH --mem=2G
#SBATCH --qos=medium
#SBATCH --gres=gpu:1
#SBATCH --time=5
#SBATCH --output=gpu-check-%j.out
#SBATCH --comment="cat=test; GPU check"
nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader
