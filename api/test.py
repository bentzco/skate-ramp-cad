# Test file to setup a quarter pipe (basic ramp) and build a basic model.
import build123d as b3d
from ocp_vscode import show, set_port
import math

set_port(3939)

R, H, deck, width = 60, 36, 12, 48
t_max = math.acos((R - H) / R)        
n = 20
curve = [(R * math.sin(t_max * i / n), R - R * math.cos(t_max * i / n))
         for i in range(n + 1)]   

x_top = curve[-1][0]
pts = curve + [(x_top + deck, H), (x_top + deck, 0)] 

profile = b3d.Polyline(*pts, close=True)
face = b3d.make_face(profile)
ramp = b3d.extrude(face, amount=50)

# show(ramp)

b3d.export_stl(ramp, "quarter_pipe.stl", tolerance=0.1)

imported_ramp = b3d.import_stl("quarter_pipe.stl")
show(imported_ramp)