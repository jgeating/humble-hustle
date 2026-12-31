import sys
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyArrowPatch, Rectangle, Arc
plt.rcParams["font.family"] = "Helvetica Neue"
INK, SOFT, PUSH, TURN = "#1b1f24", "#5b6470", "#c8431f", "#1f5fbf"
fig, axs = plt.subplots(1, 2, figsize=(13, 7.9), dpi=150, gridspec_kw=dict(width_ratios=[1.14, 1], wspace=.06))
fig.patch.set_facecolor("white")
def arrow(ax, a, b, c, w=5):
    ax.add_patch(FancyArrowPatch(a, b, arrowstyle="-|>", mutation_scale=26, lw=w, color=c, shrinkA=0, shrinkB=0, zorder=5))
def door(ax, y, reach, nm, note):
    ax.add_patch(Rectangle((0, y-.025), 1.0, .05, color="#c9a06a", zorder=2))
    ax.add_patch(Circle((0, y), .05, color=INK, zorder=4))
    arrow(ax, (reach, y-.33), (reach, y-.035), PUSH)
    ax.text(reach+.04, y-.24, "same push:\n10 newtons", color=PUSH, fontsize=14, va="center")
    ax.annotate("", (0, y+.12), (reach, y+.12), arrowprops=dict(arrowstyle="<->", color=SOFT, lw=1.8))
    ax.text(reach/2, y+.15, note, color=SOFT, fontsize=14, ha="center", va="bottom")
    ax.text(1.42, y+.03, nm, color=TURN, fontsize=25, weight="bold", ha="center", va="center")
    ax.text(1.42, y-.09, "newton-meters", color=TURN, fontsize=13.5, ha="center", va="center")
ax = axs[0]
ax.set_title("A door, seen from above", fontsize=18, weight="bold", loc="left", color=INK, pad=12)
door(ax, 1.05, 1.0, "10", "1 meter from the hinge")
door(ax, .28, .5, "5", "half a meter")
ax.text(-.02, .93, "hinge", fontsize=13, color=INK, ha="center", va="top")
ax.text(-.02, .16, "hinge", fontsize=13, color=INK, ha="center", va="top")
ax.text(1.42, 1.29, "turning effort\n(called torque)", color=TURN, fontsize=14.5, ha="center")
ax.set_xlim(-.18, 1.72); ax.set_ylim(-.2, 1.5); ax.set_aspect("equal")
ax = axs[1]
ax.set_title("A robot arm, seen from the side", fontsize=18, weight="bold", loc="left", color=INK, pad=12)
ax.add_patch(Rectangle((-.08, .1), .16, .72, color="#d5dae0", zorder=1))
ax.add_patch(Rectangle((0, .85), .7, .07, color="#8d98a5", zorder=2))
ax.add_patch(Circle((0, .885), .125, color=INK, zorder=4))
ax.text(.0, .885, "motor", fontsize=11, color="white", ha="center", va="center", zorder=6, weight="bold")
ax.add_patch(FancyArrowPatch((.13, 1.02), (-.2, .84), connectionstyle="arc3,rad=.55", arrowstyle="-|>", mutation_scale=24, lw=4, color=TURN, zorder=5))
ax.add_patch(Rectangle((.6, .27), .2, .15, color=PUSH, zorder=3)); ax.text(.7, .345, "2 kg", color="white", fontsize=14, weight="bold", ha="center", va="center", zorder=6)
arrow(ax, (.7, .85), (.7, .42), PUSH)
ax.text(.76, .62, "its weight pulls\ndown with about\n20 newtons", color=PUSH, fontsize=14, va="center", ha="left")
ax.annotate("", (0, 1.2), (.7, 1.2), arrowprops=dict(arrowstyle="<->", color=SOFT, lw=1.8))
ax.text(.35, 1.23, "0.7 meter", color=SOFT, fontsize=14, ha="center", va="bottom")
ax.text(.62, .13, "14", color=TURN, fontsize=25, weight="bold", ha="center", va="center")
ax.text(.62, .04, "newton-meters the motor must hold,\nbefore the arm's own weight", color=TURN, fontsize=13.5, ha="center", va="top")
ax.set_xlim(-.36, 1.3); ax.set_ylim(-.2, 1.5); ax.set_aspect("equal")
for a in axs: a.set_axis_off()
fig.text(.5, .075, "Turning effort = push × distance from the turning point.   10 newtons is about the weight of a 1-liter bottle of water.", ha="center", fontsize=15, color=INK, weight="medium")
fig.text(.5, .03, "Teaching drawing, not a measurement.", ha="center", fontsize=12.5, color=SOFT)
fig.subplots_adjust(left=.03, right=.985, top=.91, bottom=.11)
fig.savefig(sys.argv[1], facecolor="white")
